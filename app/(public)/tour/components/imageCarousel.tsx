// components/ImageCarousel.tsx
"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import type { FC } from "react";

interface CarouselItem {
    imageUrl: string;
    name: string;
}

interface Props {
    items: CarouselItem[];
}

const ImageCarousel: FC<Props> = ({ items }) => {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
    const [slidesToShow, setSlidesToShow] = useState(2);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) setSlidesToShow(5);
            else if (window.innerWidth >= 768) setSlidesToShow(3);
            else setSlidesToShow(2);
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const slideWidth = `${100 / slidesToShow}%`;

    return (
        <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
                {items.map((item, index) => (
                    <div
                        key={index}
                        className="relative flex-shrink-0 pr-2"
                        style={{ width: slideWidth }}
                    >
                        <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-70 object-cover rounded-lg"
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
