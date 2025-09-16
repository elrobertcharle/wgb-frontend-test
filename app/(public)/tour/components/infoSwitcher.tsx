// components/VercelShowcase.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';

const showcases = [
    {
        id: 'netflix',
        title: 'Improve page speed and Core Web Vitals by serving content from the edge.',
        description:
            'Your team’s toolkit to stop configuring and start innovating. Securely build, deploy, and scale the best web experiences with Vercel deploy, and scale the best web experiences with Vercel.',
        button1: 'Get a demo',
        button2: 'Explore the Product',
        stat: '20 days saved.',
        logo: '/icons/svgs/phisicallevel.svg',
    },
    {
        id: 'tripadvisor',
        title: '98% faster time to market.',
        description:
            'From staging to production in seconds. Accelerate your time to market with seamless developer experience.',
        button1: 'Get a demo',
        button2: 'Explore the Product',
        stat: '98% faster time to market.',
        logo: '/icons/svgs/food.svg',
    },
    {
        id: 'box',
        title: '300% increase in SEO.',
        description:
            'Improve page speed and Core Web Vitals by serving content from the edge.',
        button1: 'Get a demo',
        button2: 'Explore the Product',
        stat: '300% increase in SEO.',
        logo: '/icons/svgs/lodging.svg',
    },
    {
        id: 'ebay',
        title: '6× faster to build + deploy.',
        description:
            'Iterate with confidence. Preview every change and ship faster.',
        button1: 'Get a demo',
        button2: 'Explore the Product',
        stat: '6× faster to build + deploy.',
        logo: '/icons/svgs/birding.svg',
    },
];

export default function InfoSwitcher() {
    const [selected, setSelected] = useState(showcases[0]);

    return (
        <div className=" ">
            <div className='flex flex-col max-w-7xl border border-border'>
                {/* Top Info Section */}
                <div className="flex flex-row gap-8 mx-auto items-start p-10">
                    <div className='max-w-lg '>
                        <h1 className="text-4xl  md:text-2xl font-semibold tracking-tighter text-base-content">
                            {selected.title}
                        </h1>
                    </div>
                    <div className='flex flex-col  '>

                        <p className=" text-base-400 text-lg max-w-2xl mx-auto">
                            {selected.description}
                        </p>
                        <div className="mt-8 flex justify-start gap-4 flex-wrap">
                            <button className="px-6 py-3 font-medium  bg-foreground text-base-100 rounded-full text-sm  hover:bg-foreground/80 transition">
                                {selected.button1}
                            </button>
                            <button className="px-6 py-3 border border-border text-foreground  rounded-full text-sm font-medium hover:bg-border/80">
                                {selected.button2}
                            </button>

                        </div>
                    </div>
                </div>

                {/* Bottom Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-[1px]  w-full mx-auto  border border-border  ">
                    {showcases.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setSelected(item)}
                            className={`flex flex-col justify-between  px-6 py-6 text-left hover:bg-base-400/10 transition ${selected.id === item.id ? 'border-b-2 border-foreground' : ''
                                }`}
                        >
                            <div className="">
                                <Image
                                    src={item.logo}
                                    alt={item.id}
                                    width={100}
                                    height={100}
                                    className="h-10 w-auto"
                                />
                            </div>
                            <div className='mt-10'>
                                <p className="text-lg font-semibold leading-tight">
                                    {item.stat.split(' ')[0]}{' '}
                                    <span className="text-base-400">
                                        {item.stat.split(' ').slice(1).join(' ')}
                                    </span>
                                </p>
                            </div>

                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
