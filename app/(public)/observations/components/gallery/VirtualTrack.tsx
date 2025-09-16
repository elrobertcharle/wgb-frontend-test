// components/VirtualTrack.tsx
'use client';

import { FC, ReactElement, cloneElement, useState, useCallback } from 'react';
import Image from 'next/image';
import useIntersectionObserver from '@/hooks/useIntersectionObserver';
import { Photo } from '@/modules/observation/types';

// Define the shape of a track from our layout calculation
interface Track {
    photos: {
        photo: Photo;
        width: number;
        height: number;
    }[];
}

interface VirtualTrackProps {
    track: Track;
    top: number;
    spacing: number;
}

export const VirtualTrack: FC<VirtualTrackProps> = ({ track, top, spacing }) => {
    const [isVisible, setIsVisible] = useState(false);

    // Use an observer to track if this entire row is visible
    const { observe, unobserve } = useIntersectionObserver('200px');

    const trackRef = useCallback((node: HTMLDivElement | null) => {
        unobserve();
        if (node) {
            observe(node, (entry) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            });
        }
    }, [observe, unobserve]);

    // The height of the row is determined by its first photo
    const height = track.photos[0].height;

    return (
        <div
            ref={trackRef}
            className="absolute w-full"
            style={{ top: `${top}px`, height: `${height}px` }}
        >
            {/* Only render the images if the track is visible */}
            {isVisible && track.photos.map(({ photo, width, height }, photoIndex) => {
                const photoLeft = track.photos.slice(0, photoIndex).reduce((acc, p) => acc + p.width + spacing, 0);
                return (
                    <div
                        key={photo.id}
                        className="absolute transition-opacity duration-500 ease-in-out hover:z-10"
                        style={{
                            top: 0,
                            left: `${photoLeft}px`,
                            width: `${width}px`,
                            height: `${height}px`,
                        }}
                    >
                        <Image
                            src={photo.src}
                            alt={photo.alt || "Gallery image"}
                            fill
                            className="object-cover " //rounded-md shadow-lg
                            sizes="(max-width: 768px) 100vw, 50vw"
                            priority={photoIndex < 2} // Prioritize images in the first couple of columns
                        />
                    </div>
                );
            })}
        </div>
    );
};