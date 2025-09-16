// "use client";

// import { useEffect, useState, useCallback } from "react";
// import VirtualizedMasonry from "./components/gallery/VirtualizedMasonry";
// import { fetchFlickrImages, fetchImageSizes } from "@/lib/flickr";
// import type { GalleryImage } from "./components/gallery/types";

// export default function GalleryPage() {
//   const [images, setImages] = useState<GalleryImage[]>([]);
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const loadImages = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       const raw = await fetchFlickrImages(page);
//       const withSizes: GalleryImage[] = await Promise.all(
//         raw.map(async (photo, index) => {
//           try {
//             const size = await fetchImageSizes(photo.id);
//             return {
//               id: photo.id,
//               key: `${photo.id}_${Date.now()}_${index}`, // ✅ safe unique key
//               src: size.url,
//               alt: photo.title,
//               width: size.width,
//               height: size.height,
//             };
//           } catch {
//             console.warn("Skipping photo with missing size:", photo.id);
//             return null;
//           }
//         })
//       ).then((results) => results.filter(Boolean) as GalleryImage[]);


//       setImages((prev) => [...prev, ...withSizes]);
//       setPage((prev) => prev + 1);
//     } catch (err) {
//       setError("Failed to load images");
//     } finally {
//       setLoading(false);
//     }
//   }, [page]);

//   useEffect(() => {
//     loadImages();
//   }, []);

//   return (
//     <div className="px-4 py-10">
//       <h1 className="text-4xl font-bold mb-6 text-center">Flickr Masonry Gallery</h1>
//       <VirtualizedMasonry images={images} loadMoreImages={loadImages} />
//       {loading && <p className="text-center py-4 text-gray-500">Loading...</p>}
//       {error && <p className="text-center text-red-500">{error}</p>}
//     </div>
//   );
// }

// app/page.tsx
import { PhotoGallery } from './components/gallery/PhotoGallery';
import { fetchImages } from '@/modules/observation/flickr';

export default async function HomePage() {
  // Fetch the first batch of photos on the server
  const initialPhotos = await fetchImages({ page: 1, limit: 20 });

  return (
    // This makes the <main> element fill the entire viewport and handle scrolling
    <main className="h-screen w-screen overflow-y-auto px-8">
      <div className=" pt-28">
        <h1 className="text-4xl font-bold text-base-content ">Birding Observations</h1>
        <p className=" text-lg mb-8 text-base-400">Explore the beauty of birding through our curated photo gallery.</p>
      </div>
      <div className=' '><PhotoGallery initialPhotos={initialPhotos} /></div>

    </main>
  );
}