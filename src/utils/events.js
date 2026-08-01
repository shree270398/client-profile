export const galleryBus = new EventTarget()
export const GALLERY_FILTER_EVENT = 'gallery-filter'

export function setGalleryFilter(category) {
  galleryBus.dispatchEvent(new CustomEvent(GALLERY_FILTER_EVENT, { detail: { category } }))
  document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })
}
