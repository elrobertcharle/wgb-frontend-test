// // components/PhotoGallery.tsx
// 'use client';

// import { useState, useRef, useCallback, useEffect, FC } from 'react';
// import { Photo } from '@/modules/observation/types';
// import computeRowsLayout from '@/lib/layouts/rows';

// import useIntersectionObserver from '@/hooks/useIntersectionObserver';
// import useEventCallback from '@/hooks/useEventCallback';
// import { VirtualTrack } from './VirtualTrack';

// enum Status {
//     IDLE,
//     LOADING,
//     ERROR,
//     FINISHED,
// }

// // *** ADD THIS INTERFACE BACK ***
// interface PhotoGalleryProps {
//     initialPhotos: Photo[];
// }

// const LoadingSpinner: FC = () => (
//     <div className="flex justify-center items-center p-8">
//         <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
//     </div>
// );

// // The component now correctly finds its props type
// export const PhotoGallery: FC<PhotoGalleryProps> = ({ initialPhotos }) => {
//     const [photos, setPhotos] = useState<Photo[]>(initialPhotos);
//     const [page, setPage] = useState(2);
//     const [status, setStatus] = useState<Status>(Status.IDLE);

//     const containerRef = useRef<HTMLDivElement>(null);
//     const [containerWidth, setContainerWidth] = useState(0);
//     const fetching = useRef(false);

//     useEffect(() => {
//         if (containerRef.current) {
//             setContainerWidth(containerRef.current.clientWidth);
//             const resizeObserver = new ResizeObserver(entries => {
//                 for (let entry of entries) {
//                     setContainerWidth(entry.contentRect.width);
//                 }
//             });
//             resizeObserver.observe(containerRef.current);
//             return () => resizeObserver.disconnect();
//         }
//     }, []);

//     const loadMorePhotos = useEventCallback(async () => {
//         if (fetching.current || status === Status.FINISHED) return;
//         fetching.current = true;
//         setStatus(Status.LOADING);
//         try {
//             const response = await fetch(`/api/photos?page=${page}&limit=20`);
//             if (!response.ok) throw new Error("Failed to fetch");
//             const newPhotos: Photo[] = await response.json();
//             if (newPhotos.length === 0) {
//                 setStatus(Status.FINISHED);
//             } else {
//                 setPhotos(prev => [...prev, ...newPhotos]);
//                 setPage(prev => prev + 1);
//                 setStatus(Status.IDLE);
//             }
//         } catch (error) {
//             console.error("Failed to load more photos:", error);
//             setStatus(Status.ERROR);
//         } finally {
//             fetching.current = false;
//         }
//     });

//     const { observe, unobserve } = useIntersectionObserver("800px");

//     const sentinelRef = useCallback((node: HTMLDivElement | null) => {
//         unobserve();
//         if (node) {
//             observe(node, (entry) => {
//                 if (entry.isIntersecting) {
//                     loadMorePhotos();
//                 }
//             });
//         }
//     }, [observe, unobserve, loadMorePhotos]);

//     const photoLayout = containerWidth > 0
//         ? computeRowsLayout(photos, 10, 5, containerWidth, 300)
//         : undefined;

//     return (
//         <div ref={containerRef}>
//             {photoLayout ? (
//                 <div
//                     className="relative"
//                     style={{ height: `${photoLayout.tracks.reduce((acc, track) => acc + track.photos[0].height + photoLayout.spacing, 0)}px` }}>

//                     {photoLayout.tracks.map((track, trackIndex) => {
//                         const trackTop = photoLayout.tracks.slice(0, trackIndex).reduce((acc, t) => acc + t.photos[0].height + photoLayout.spacing, 0);
//                         return (
//                             <VirtualTrack
//                                 key={trackIndex}
//                                 track={track}
//                                 top={trackTop}
//                                 spacing={photoLayout.spacing}
//                             />
//                         );
//                     })}
//                 </div>
//             ) : (
//                 <LoadingSpinner />
//             )}

//             <div ref={sentinelRef}>
//                 {status === Status.LOADING && <LoadingSpinner />}
//                 {status === Status.FINISHED && <p className="text-center text-gray-500 py-8">You've reached the end! 🦥</p>}
//                 {status === Status.ERROR && <p className="text-center text-red-500 py-8">Failed to load more images.</p>}
//             </div>
//         </div>
//     );
// };

// components/PhotoGallery.tsx

// components/PhotoGallery.tsx

'use client';

import { useState, useRef, useCallback, useEffect, FC } from 'react';
import { Photo } from '@/modules/observation/types';
import computeRowsLayout from '@/lib/layouts/rows'; // <-- We are back to using the rows layout
import { VirtualTrack } from './VirtualTrack';

import useIntersectionObserver from '@/hooks/useIntersectionObserver';
import useEventCallback from '@/hooks/useEventCallback';

enum Status {
    IDLE,
    LOADING,
    ERROR,
    FINISHED,
}

interface PhotoGalleryProps {
    initialPhotos: Photo[];
}

const LoadingSpinner: FC = () => (
    <div className="flex justify-center items-center p-8">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
);

export const PhotoGallery: FC<PhotoGalleryProps> = ({ initialPhotos }) => {
    const [photos, setPhotos] = useState<Photo[]>(initialPhotos);
    const [page, setPage] = useState(2);
    const [status, setStatus] = useState<Status>(Status.IDLE);

    const containerRef = useRef<HTMLDivElement>(null);
    const [containerWidth, setContainerWidth] = useState(0);
    const fetching = useRef(false);

    useEffect(() => {
        if (containerRef.current) {
            setContainerWidth(containerRef.current.clientWidth);
            const resizeObserver = new ResizeObserver(entries => {
                for (const entry of entries) {
                    setContainerWidth(entry.contentRect.width);
                }
            });
            resizeObserver.observe(containerRef.current);
            return () => resizeObserver.disconnect();
        }
    }, []);

    const loadMorePhotos = useEventCallback(async () => {
        if (fetching.current || status === Status.FINISHED) return;
        fetching.current = true;
        setStatus(Status.LOADING);
        try {
            const response = await fetch(`/api/photos?page=${page}&limit=20`);
            if (!response.ok) throw new Error("Failed to fetch");
            const newPhotos: Photo[] = await response.json();
            if (newPhotos.length === 0) {
                setStatus(Status.FINISHED);
            } else {
                setPhotos(prev => [...prev, ...newPhotos]);
                setPage(prev => prev + 1);
                setStatus(Status.IDLE);
            }
        } catch (error) {
            console.error("Failed to load more photos:", error);
            setStatus(Status.ERROR);
        } finally {
            fetching.current = false;
        }
    });

    const { observe, unobserve } = useIntersectionObserver("800px");

    const sentinelRef = useCallback((node: HTMLDivElement | null) => {
        unobserve();
        if (node) {
            observe(node, (entry) => {
                if (entry.isIntersecting) {
                    loadMorePhotos();
                }
            });
        }
    }, [observe, unobserve, loadMorePhotos]);

    // *** THE FINAL FIX IS HERE ***
    // We add minPhotos and maxPhotos as the last two arguments
    const photoLayout = containerWidth > 0
        ? computeRowsLayout(photos, 10, 0, containerWidth, 220, 1, 4)
        : undefined;

    return (
        <div ref={containerRef}>
            {photoLayout ? (
                // We use the VirtualTrack component again for the best performance with rows
                <div
                    className="relative"
                    style={{ height: `${photoLayout.tracks.reduce((acc, track) => acc + track.photos[0].height + photoLayout.spacing, 0)}px` }}>

                    {photoLayout.tracks.map((track, trackIndex) => {
                        const trackTop = photoLayout.tracks.slice(0, trackIndex).reduce((acc, t) => acc + t.photos[0].height + photoLayout.spacing, 0);
                        return (
                            <VirtualTrack
                                key={trackIndex}
                                track={track}
                                top={trackTop}
                                spacing={photoLayout.spacing}
                            />
                        );
                    })}
                </div>
            ) : (
                <LoadingSpinner />
            )}

            <div ref={sentinelRef}>
                {status === Status.LOADING && <LoadingSpinner />}
                {status === Status.FINISHED && <p className="text-center text-gray-500 py-8">You've reached the end! 🦥</p>}
                {status === Status.ERROR && <p className="text-center text-red-500 py-8">Failed to load more images.</p>}
            </div>
        </div>
    );
};