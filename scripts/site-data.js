const textFields = ['alt', 'description', 'height', 'width', 'capacity', 'price', 'availability', 'care', 'shipping'];

function imagePath(value) {
  if (typeof value !== 'string' || !/^\/?images\/[\w .-]+\.(jpe?g|png|webp)$/i.test(value)) {
    throw new Error('Choose a JPG, PNG, or WebP photo from the images folder.');
  }
  return value.replace(/^\//, '');
}

// Keep the public gallery and local editor compatible with both catalog formats.
function normalizeCatalog(data) {
  if (!Array.isArray(data.categories) || !data.categories.length || data.categories.some(c => typeof c !== 'string' || !c.trim()) ||
      !Array.isArray(data.pieces) || data.pieces.length > 500) throw new Error('Invalid pottery catalog.');
  const ids = new Set();
  const pieces = data.pieces.map(piece => {
    if (typeof piece.id !== 'string' || !piece.id || ids.has(piece.id) || typeof piece.title !== 'string' || !piece.title.trim() ||
        !data.categories.includes(piece.category) || typeof piece.published !== 'boolean') throw new Error('Each pot needs a unique ID, title, category, and visibility setting.');
    ids.add(piece.id);
    const views = Array.isArray(piece.photos) ? piece.photos : (piece.images || []).map(src => ({ src, alt: piece.imageAlts?.[src] || piece.alt || piece.title }));
    if (!views.length) throw new Error(`Add a photo for ${piece.title}.`);
    const images = [], imageAlts = {};
    for (const view of views) {
      const src = imagePath(view.src);
      if (images.includes(src) || typeof view.alt !== 'string' || !view.alt.trim()) throw new Error(`Each photo of ${piece.title} needs its own description and a unique image.`);
      images.push(src); imageAlts[src] = view.alt;
    }
    const { photos, ...result } = piece;
    for (const field of textFields) {
      if (result[field] == null) result[field] = '';
      if (typeof result[field] !== 'string') throw new Error(`Invalid ${field} for ${piece.title}.`);
    }
    return { ...result, purpose: !!piece.purpose, images, imageAlts };
  });
  return { ...data, categories: [...data.categories], pieces };
}

function storedCatalog(data) {
  const catalog = normalizeCatalog(data);
  return { ...catalog, pieces: catalog.pieces.map(piece => {
    const { images, imageAlts, ...rest } = piece;
    return { ...rest, photos: images.map(src => ({ src: '/' + src, alt: imageAlts[src] })) };
  }) };
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function renderIndex(template, settings) {
  const src = imagePath(settings.mainImage);
  if (typeof settings.mainImageAlt !== 'string' || !settings.mainImageAlt.trim()) throw new Error('Describe the home page photo.');
  if (typeof settings.contactEmail !== 'string' || !/^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(settings.contactEmail)) throw new Error('Enter a valid contact email.');
  const values = { MAIN_IMAGE: src, MAIN_IMAGE_ALT: settings.mainImageAlt, CONTACT_EMAIL: settings.contactEmail };
  return template.replace(/\{\{(MAIN_IMAGE|MAIN_IMAGE_ALT|CONTACT_EMAIL)\}\}/g, (_, key) => escapeHtml(values[key]));
}

module.exports = { imagePath, normalizeCatalog, storedCatalog, renderIndex };
