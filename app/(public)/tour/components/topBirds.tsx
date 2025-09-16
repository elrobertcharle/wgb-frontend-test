// components/AdventureShowcase.tsx
'use client';

import ImageCarousel from './imageCarousel';

interface CarouselItem {
    imageUrl: string;
    name: string;
}

interface Props {
    title: string;
    description: string;
    buttonText?: string;
    items: CarouselItem[];
}

export default function TopBirds({
    title,
    description,
    buttonText = 'See All species for this tour',
    items,
}: Props) {
    return (
        <section className="flex flex-col lg:flex-row items-start justify-between w-full px-8 py-12 gap-8  ">
            {/* Left Text Column */}
            <div className="flex flex-col justify-between max-w-lg lg:pr-12 ">
                <div>
                    <h2 className="text-3xl lg:text-4xl font-semibold text-base-content mb-4">
                        {title}
                    </h2>
                    <p className="text-md lg:text-xl text-base-400 leading-relaxed mb-10">
                        {description}
                    </p>
                </div>
                {/* <button className="bg-black text-background text-sm font-semibold px-6 py-3 rounded-full w-fit hover:bg-neutral-800 transition">
                    {buttonText}
                </button> */}
                <div>
                    <a className="gap-2 inline-flex justify-center rounded-full text-sm/6  bg-foreground text-background hover:bg-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-950 px-4 py-2" href="/plus/templates">{buttonText}<svg fill="currentColor" aria-hidden="true" viewBox="0 0 10 10" className="-mr-0.5 w-2.5">
                        <path d="M4.85355 0.146423L9.70711 4.99998L4.85355 9.85353L4.14645 9.14642L7.79289 5.49998H0V4.49998H7.79289L4.14645 0.85353L4.85355 0.146423Z"></path>
                    </svg>
                    </a>
                </div>
            </div>

            {/* Right Image Carousel */}
            <div className="flex-1 w-full">
                <ImageCarousel items={items} />
            </div>
        </section>
    );
}
