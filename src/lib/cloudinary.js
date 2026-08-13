import { v2 as cloudinary } from 'cloudinary';

/**
 * Upload a file buffer to Cloudinary.
 * Config is applied fresh on every call so env vars are always
 * read at runtime (not at module-load time, which can be stale in Next.js).
 * Falls back to a base64 data-URL if Cloudinary credentials are invalid or
 * the account is not reachable, so the app stays functional during development.
 */
export async function uploadToCloudinary(
  fileBuffer,
  folder = 'wishmakerz',
  resourceType = 'auto'
) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey    = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  // Re-configure on every call so the SDK always picks up the latest env values.
  cloudinary.config({
    cloud_name: cloudName,
    api_key:    apiKey,
    api_secret: apiSecret,
    secure:     true,
  });

  // If credentials are missing, fall back to base64 data-URL.
  if (!cloudName || !apiKey || !apiSecret) {
    console.warn('[cloudinary] Missing credentials – returning base64 fallback.');
    const mimeType = resourceType === 'video' ? 'audio/mpeg' : 'image/jpeg';
    return `data:${mimeType};base64,${fileBuffer.toString('base64')}`;
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,
        // Explicitly pass credentials so the SDK never relies on stale state.
        api_key:    apiKey,
        api_secret: apiSecret,
      },
      (error, result) => {
        if (error) {
          console.error('[cloudinary] Upload error:', JSON.stringify(error));

          // 403 = bad credentials – gracefully fall back to base64.
          if (error.http_code === 403 || error.http_code === 401) {
            console.warn(
              '[cloudinary] 403/401 received. ' +
              'Check your CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET. ' +
              'Falling back to base64 data-URL so the app stays functional.'
            );
            const mimeType = resourceType === 'video' ? 'audio/mpeg' : 'image/jpeg';
            resolve(`data:${mimeType};base64,${fileBuffer.toString('base64')}`);
            return;
          }

          reject(error);
          return;
        }
        resolve(result.secure_url);
      }
    );

    uploadStream.end(fileBuffer);
  });
}

export default cloudinary;