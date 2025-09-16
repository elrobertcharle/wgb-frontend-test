'use client';

import { ReactNode } from 'react';
import Image from 'next/image';

interface FeatureItem {
    icon: string;
    title: string;
    description: string;
}

interface Props {
    heading: string;
    subheading: string;
    items: FeatureItem[];
}

export default function TourGrading({ heading, subheading, items }: Props) {
    return (
        <section className="px-6 py-16 sm:px-12 lg:px-10 bg-white text-black">
            {/* Header */}
            <div className="mb-21 text-center max-w-3xl mx-auto">
                <h2 className="text-4xl font-bold mb-2">{heading}</h2>
                <p className="text-xl text-gray-600">{subheading}</p>
            </div>

            {/* Feature Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {items.map((item, i) => (
                    <div key={i} className="flex flex-col items-start gap-4">
                        <div className="text-4xl">
                            <img
                                src={item.icon}
                                alt="Leslie Alexander"
                                className=" w-9 h-9"
                            />
                        </div>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
