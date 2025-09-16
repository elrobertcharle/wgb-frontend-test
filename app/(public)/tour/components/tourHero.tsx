'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import ImageCarousel from './imagecarouselHero'; // adjust path if needed
import { motion, AnimatePresence } from 'framer-motion';

const tourImages = [
    'https://images.unsplash.com/photo-1480044965905-02098d419e96?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1576085898323-218337e3e43c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&id=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&id=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1470116073782-48ae2ccd8ffd?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJpcmR8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1520808663317-647b476a81b9?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGJpcmR8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1551085254-e96b210db58a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGJpcmR8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1591055749071-927e6ddffc82?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGJpcmR8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1530442620790-29fad255207a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fGJpcmR8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1552727451-6f5671e14d83?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
];


export default function TourHero() {
    const [mainImage, setMainImage] = useState(tourImages[0]);

    return (
        <div className="relative h-screen">
            {/* GRID – 2 COLUMNS (50/50) */}
            <div className="grid grid-cols-2 h-full">
                {/* LEFT SIDE – Main Image with Smooth Fade Effect */}
                <div className="relative">
                    <div className="absolute inset-0">
                        <AnimatePresence mode="wait">
                            {tourImages.map((img) => (
                                <motion.div
                                    key={img}
                                    initial={{ opacity: img === mainImage ? 0 : 1 }}
                                    animate={{ opacity: img === mainImage ? 1 : 0 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: img === mainImage ? 0.4 : 0.8 }}
                                    className={`absolute inset-0 ${img !== mainImage ? 'z-0' : 'z-10'} pointer-events-none`}
                                >
                                    <Image
                                        src={img}
                                        alt="Main Tour"
                                        layout="fill"
                                        objectFit="cover"
                                        className="rounded-none"
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                    {/* OVERLAYED TEXT ON LEFT IMAGE */}
                    <div className="absolute inset-0 z-20 flex flex-col justify-between p-10 text-white/80 max-w-2xl">
                        <div>
                            <h2 className="text-xs uppercase tracking-widest sm:pt-36">Central America</h2>
                            <h1 className="text-4xl  leading-tight mt-2">Sayulita Tours, West Mexico</h1>
                        </div>
                        <div className="text-sm max-w-md  rounded-md">
                            Discover the rich avian life of Sayulita. Guided by passionate locals, our tours blend scenic beauty and bird-watching excitement.

                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE – Info */}
                <div className="grid grid-cols-1 grid-rows-[2fr_auto] sm:px-2 pl-8 lg:p-0 ">
                    <div className="flex flex-col sm:mr-4 items-end px-4 py-2 max-lg:line-y max-lg:mt-6 sm:px-2 md:pt-45">
                        <h1 className="text-3xl lg:text-4xl font-medium mb-4 md:max-w-xl pb-10 text-foreground">Sayulita Bird Watching Tours, West Mexico</h1>
                        <p className='max-w-xl pb-10 text-md lg:text-lg text-foreground/80 leading-relaxed'>We are a 100% Mexican Birding Tour Operator that offers high quality bird watching tours around Sayulita in West Mexico.</p>

                        <div className="flex  gap-4 px-4 py-2 whitespace-nowrap items-center  max-lg:mt-6 sm:px-2 ">
                            <div className=" flex flex-wrap justify-center ">
                                <div className="  justify-items-start">
                                    <div className=" border-l-2 border-base-100/60">
                                        <p className="text-sm  text-base-400/70  pl-3">
                                            Price
                                        </p>
                                        <p className="text-2xl -mt-1 text-foreground font-medium pl-3">$2200</p></div>

                                </div>
                                <div className="px-4 justify-items-start">
                                    <div className=" border-l-2 border-base-100/60">
                                        <p className="text-sm  text-base-400/70  pl-3">
                                            Days
                                        </p>
                                        <p className="text-2xl -mt-1 text-foreground font-medium pl-3">13</p>
                                    </div>

                                </div>
                                <div className="px-4  justify-items-start">
                                    <div className=" border-l-2 border-base-100/60">
                                        <p className="text-sm text-base-400/70  pl-3">
                                            Species
                                        </p>
                                        <p className="text-2xl  -mt-1 text-foreground font-medium pl-3">200</p>
                                    </div>

                                </div>
                                <div className="px-4 justify-items-start">
                                    <div className=" border-l-2 border-base-100/60">
                                        <p className="text-sm text-base-400/70  pl-3">
                                            Guest
                                        </p>
                                        <p className="text-2xl  -mt-1 text-foreground font-medium pl-3">12</p>
                                    </div>

                                </div>

                            </div>
                            <div className='pl-12'>
                                <a className="gap-2 inline-flex justify-center rounded-full text-sm/6  bg-foreground text-background hover:bg-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-950 px-4 py-2" href="/plus/templates">Book Now<svg fill="currentColor" aria-hidden="true" viewBox="0 0 10 10" className="-mr-0.5 w-2.5">
                                    <path d="M4.85355 0.146423L9.70711 4.99998L4.85355 9.85353L4.14645 9.14642L7.79289 5.49998H0V4.49998H7.79289L4.14645 0.85353L4.85355 0.146423Z"></path>
                                </svg>
                                </a>
                            </div>
                            {/* <a className="gap-2 inline-flex justify-center rounded-full text-sm/6  text-foreground/80 ring-1 ring-foreground/10 hover:ring-foreground/20 px-4 py-2" href="/plus/ui-blocks">More details
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-shield"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                            </a> */}
                        </div>
                    </div>
                    <div></div>
                </div>
            </div>

            {/* CAROUSEL AT BOTTOM – 60% Width */}
            <div className="absolute bottom-0 right-0 w-[60%] z-10 p-6">
                <ImageCarousel
                    items={tourImages.filter(img => img !== mainImage).map((img) => ({
                        imageUrl: img,
                        name: 'Tour Image',
                        onClick: () => setMainImage(img),
                    }))}
                />
            </div>
        </div>
    );
}
