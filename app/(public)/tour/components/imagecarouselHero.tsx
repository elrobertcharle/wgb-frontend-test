'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { useEffect, useState, useRef } from 'react';
import type { FC } from 'react';
import { EmblaCarouselType } from 'embla-carousel';

interface CarouselItem {
    imageUrl: string;
    name: string;
    onClick?: () => void;
}

interface Props {
    items: CarouselItem[];
}

const ImageCarousel: FC<Props> = ({ items }) => {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
    const [slidesToShow, setSlidesToShow] = useState(2);
    const apiRef = useRef<EmblaCarouselType>(null);

    useEffect(() => {
        if (emblaApi) {
            apiRef.current = emblaApi;
        }
    }, [emblaApi]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1280) setSlidesToShow(5);
            // else if (window.innerWidth >= 1024) setSlidesToShow(4);
            else if (window.innerWidth >= 768) setSlidesToShow(3);
            else setSlidesToShow(2);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const slideWidth = `${100 / slidesToShow}%`;

    return (
        <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex m-5 " >
                {items.map((item, index) => (
                    <div
                        key={index}
                        className="relative flex-shrink-0  cursor-pointer rounded-lg shadow-md mr-6"
                        style={{ width: slideWidth }}
                        onClick={() => {
                            item.onClick?.();
                            if (apiRef.current) {
                                apiRef.current.scrollTo(index + 1); // scrolls past the current one
                            }
                        }}
                    >
                        <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-64 object-cover rounded-lg "
                        />
                        <div className="absolute bottom-2 left-2 bg-black/50 text-white text-sm px-2 py-1 rounded">
                            {item.name}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageCarousel;
