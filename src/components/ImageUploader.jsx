'use client';

import { useState } from 'react';
import { Upload, X, ArrowLeft, ArrowRight, Image as ImageIcon, Loader2 } from 'lucide-react';

export default function ImageUploader({ images = [], onChange }) {
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');

  const MAX_IMAGES = 10;
  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  const handleFiles = async (files) => {
    setError('');
    const fileList = Array.from(files);

    if (images.length + fileList.length > MAX_IMAGES) {
      setError(`You can upload a maximum of ${MAX_IMAGES} photos.`);
      return;
    }

    const invalidType = fileList.find(f => !ALLOWED_TYPES.includes(f.type));
    if (invalidType) {
      setError('Supported image formats: JPG, JPEG, PNG, WEBP.');
      return;
    }

    const invalidSize = fileList.find(f => f.size > MAX_FILE_SIZE);
    if (invalidSize) {
      setError('Each image must be smaller than 10MB.');
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      fileList.forEach(file => formData.append('file', file));

      const response = await fetch('/api/upload/image', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        const newUrls = data.urls || [data.url];
        onChange([...images, ...newUrls]);
      } else {
        setError(data.error || 'Failed to upload image(s)');
      }
    } catch (err) {
      console.error('Upload error:', err);
      setError('Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleDelete = (index) => {
    const updated = [...images];
    updated.splice(index, 1);
    onChange(updated);
  };

  const handleMove = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= images.length) return;
    const updated = [...images];
    const temp = updated[index];
    updated[index] = updated[newIndex];
    updated[newIndex] = temp;
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span>Upload Photos</span>
            <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full border border-slate-200">
              {images.length}/{MAX_IMAGES}
            </span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Add beautiful memories for photo galleries, polaroids, or slideshows.
          </p>
        </div>
      </div>

      {/* Drag and Drop Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-7 text-center transition-all cursor-pointer ${
          dragActive
            ? 'border-rose-500 bg-rose-50/50'
            : 'border-slate-300 bg-slate-50 hover:border-slate-400 hover:bg-slate-100/60'
        }`}
      >
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={isUploading || images.length >= MAX_IMAGES}
        />

        <div className="flex flex-col items-center justify-center space-y-2.5">
          <div className="w-11 h-11 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center shadow-xs">
            {isUploading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Upload className="w-5 h-5" />
            )}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              {isUploading ? 'Uploading to cloud...' : 'Drag & drop photos here or click to browse'}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              JPG, PNG, WEBP (Max 10MB per photo)
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs">
          {error}
        </div>
      )}

      {/* Image Gallery Grid */}
      {images.length > 0 && (
        <div className="space-y-2 pt-1">
          <h4 className="text-xs font-semibold text-slate-700">
            Uploaded Photos ({images.length})
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {images.map((url, idx) => (
              <div key={idx} className="relative group rounded-xl overflow-hidden aspect-square border border-slate-200 bg-slate-100 shadow-2xs">
                <img
                  src={url}
                  alt={`Memory ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Overlay actions */}
                <div className="absolute inset-0 bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                  {idx > 0 && (
                    <button
                      type="button"
                      onClick={() => handleMove(idx, -1)}
                      className="p-1.5 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-xs"
                      title="Move Left"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleDelete(idx)}
                    className="p-1.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-xs"
                    title="Delete Image"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>

                  {idx < images.length - 1 && (
                    <button
                      type="button"
                      onClick={() => handleMove(idx, 1)}
                      className="p-1.5 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-xs"
                      title="Move Right"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="absolute bottom-1.5 left-1.5 bg-slate-900/70 text-white px-1.5 py-0.5 rounded text-[10px] font-semibold">
                  #{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
