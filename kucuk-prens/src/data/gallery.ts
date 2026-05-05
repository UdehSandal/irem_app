export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'photo-1',
    src: '/assets/ui/photo-placeholder-1.png',
    alt: 'Güzel an 1',
    caption: 'Birlikte...',
  },
  {
    id: 'photo-2',
    src: '/assets/ui/photo-placeholder-2.png',
    alt: 'Güzel an 2',
    caption: 'Her zaman...',
  },
  {
    id: 'photo-3',
    src: '/assets/ui/photo-placeholder-3.png',
    alt: 'Güzel an 3',
    caption: 'Seninle...',
  },
];
