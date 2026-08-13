// Slug generation helper

export function generateSlug(title = 'wish', recipientName = '') {
  const baseRaw = `${recipientName} ${title}`.trim() || 'surprise-wish';
  const cleanBase = baseRaw
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 30);

  const randomCode = Math.random().toString(36).substring(2, 8);
  return `${cleanBase || 'wish'}-${randomCode}`;
}
