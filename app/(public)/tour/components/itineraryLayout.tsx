// components/ItineraryLayout.tsx

'use client';

import React, { useState, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
// import { ArrowUpRight, Heart } from 'lucide-react';

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// --- Sample itinerary data ---
const itinerary = [
    {
        day: 1,
        name: 'Day 1 - Desert Adventure',
        activities: [
            {
                time: '9:00 AM',
                title: 'Breakfast',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/444.jpg',
                likes: 456,
            },
            {
                time: '11:00 AM',
                title: 'Camel Riding',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/111.jpg',
                likes: 271,
            },
        ],
    }, {
        day: 2,
        name: 'Day 2 - Desert Adventure',
        activities: [
            {
                time: '9:00 AM',
                title: 'Breakfast',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/444.jpg',
                likes: 456,
            },
            {
                time: '11:00 AM',
                title: 'Camel Riding',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/222.jpg',
                likes: 271,
            },
        ],
    }, {
        day: 3,
        name: 'Day 3 - Desert Adventure',
        activities: [
            {
                time: '9:00 AM',
                title: 'Breakfast',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/333.jpg',
                likes: 456,
            },
            {
                time: '11:00 AM',
                title: 'Camel Riding',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/222.jpg',
                likes: 271,
            },
        ],
    }, {
        day: 4,
        name: 'Day 4 - Desert Adventure',
        activities: [
            {
                time: '9:00 AM',
                title: 'Breakfast',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/111.jpg',
                likes: 456,
            },
            {
                time: '11:00 AM',
                title: 'Camel Riding',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/555.jpg',
                likes: 271,
            },
        ],
    }, {
        day: 5,
        name: 'Day 5 - Desert Adventure',
        activities: [
            {
                time: '9:00 AM',
                title: 'Breakfast',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/222.jpg',
                likes: 456,
            },
            {
                time: '11:00 AM',
                title: 'Camel Riding',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/333.jpg',
                likes: 271,
            },
        ],
    }, {
        day: 6,
        name: 'Day 6 - Desert Adventure',
        activities: [
            {
                time: '9:00 AM',
                title: 'Breakfast',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/111.jpg',
                likes: 456,
            },
            {
                time: '11:00 AM',
                title: 'Camel Riding',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/333.jpg',
                likes: 271,
            },
        ],
    },
    {
        day: 7,
        name: 'Day 7 - Island Getaway',
        activities: [],
    },
    {
        day: 8,
        name: 'Day 8 - Desert Adventure',
        activities: [
            {
                time: '9:00 AM',
                title: 'Breakfast',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/111.jpg',
                likes: 456,
            },
            {
                time: '11:00 AM',
                title: 'Camel Riding',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/333.jpg',
                likes: 271,
            },
        ],
    },
    {
        day: 9,
        name: 'Day 9 - Island Getaway',
        activities: [],
    },
    {
        day: 10,
        name: 'Day 10 - Desert Adventure',
        activities: [
            {
                time: '9:00 AM',
                title: 'Breakfast',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/111.jpg',
                likes: 456,
            },
            {
                time: '11:00 AM',
                title: 'Camel Riding',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/333.jpg',
                likes: 271,
            },
        ],
    },
    {
        day: 11,
        name: 'Day 11 - Island Getaway',
        activities: [],
    },
    {
        day: 12,
        name: 'Day 6 - Desert Adventure',
        activities: [
            {
                time: '9:00 AM',
                title: 'Breakfast',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/111.jpg',
                likes: 456,
            },
            {
                time: '11:00 AM',
                title: 'Camel Riding',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/333.jpg',
                likes: 271,
            },
        ],
    },
    {
        day: 13,
        name: 'Day 7 - Island Getaway',
        activities: [],
    },
    {
        day: 14,
        name: 'Day 14 - Desert Adventure',
        activities: [
            {
                time: '9:00 AM',
                title: 'Breakfast',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/111.jpg',
                likes: 456,
            },
            {
                time: '11:00 AM',
                title: 'Camel Riding',
                description: 'Aliquam interdum ipsum et tempor. Phasellus odiofelis, sceler.',
                imageUrl: '/images/333.jpg',
                likes: 271,
            },
        ],
    },
    {
        day: 15,
        name: 'Day 7 - Island Getaway',
        activities: [],
    }, {
        day: 16,
        name: 'Day 7 - Island Getaway',
        activities: [],
    },
];

const getWeekday = (year: number, month: number, day: number) => {
    // Basic validation to prevent invalid dates
    const lastDayOfMonth = new Date(year, month + 1, 0).getDate();
    if (day > lastDayOfMonth) {
        return daysOfWeek[new Date(year, month, lastDayOfMonth).getDay()];
    }
    const date = new Date(year, month, day);
    return daysOfWeek[date.getDay()];
};

const ItineraryLayout = () => {
    // 1. Initialize Embla Carousel with loop set to true
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start' });

    const [selectedDay, setSelectedDay] = useState<number>(1);

    // 2. Add state for responsive number of slides to show
    const [slidesToShow, setSlidesToShow] = useState(3);

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    const currentItinerary = itinerary.find((entry) => entry.day === selectedDay);

    // 3. Add effect to handle window resizing for responsiveness
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) setSlidesToShow(7);
            else if (window.innerWidth >= 768) setSlidesToShow(5);
            else setSlidesToShow(3);
        };

        handleResize(); // Set initial value
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Auto-select today if it matches a day in the itinerary
    useEffect(() => {
        const today = new Date().getDate();
        const todayEntry = itinerary.find((entry) => entry.day === today);
        if (todayEntry) setSelectedDay(todayEntry.day);
    }, []);

    // 4. Calculate slide width dynamically
    const slideWidth = `${100 / slidesToShow}%`;

    return (
        <div className="w-full px-4  mx-auto pb-10">
            <div className=" py-10  ">
                <div className="max-w-6xl  flex flex-col md:flex-row justify-between items-start gap-12">
                    {/* Left logo */}
                    <h1 className="text-3xl lg:text-4xl font-semibold text-foreground">Tour Itinerary</h1>

                    {/* Right content */}
                    <div className="max-w-xl">
                        <p className="text-sm uppercase text-base-400 tracking-wide mb-2">Location</p>
                        <p className="text-lg md:text-xl font-semibold text-foreground/80 ">
                            The perfect setting for your <br className="hidden md:block" />
                            new neighbourhood.
                        </p>
                    </div>
                </div>
            </div>

            {/* Day Selector Carousel */}
            <div className="overflow-hidden mb-6" ref={emblaRef}>
                <div className="flex">
                    {itinerary.map((entry) => (
                        // 5. Apply dynamic width and flex properties to each slide
                        <div
                            key={entry.day}
                            className="relative flex-shrink-0 pr-2"
                            style={{ flex: `0 0 ${slideWidth}` }}
                        >
                            <button
                                onClick={() => setSelectedDay(entry.day)}
                                className={`w-full h-8  border-t font-normal transition-all duration-300 px-2 flex flex-row  items-center
                  ${selectedDay === entry.day ? 'bg-foreground text-background' : 'bg-linear-to-t from-background to-base-100 text-foreground'}`}
                            >
                                <span className='text-xs pr-2'>{entry.day}</span>
                                <span className="text-xs font-medium">
                                    {getWeekday(currentYear, currentMonth, entry.day)}
                                </span>
                            </button>

                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10">

                {/* Activities Timeline */}
                <div className="md:col-span-1">
                    <div className="relative flex flex-col gap-10 pl-6">

                        {currentItinerary?.activities.length ? (
                            currentItinerary.activities.map((activity, idx) => (
                                <div key={idx} className="relative">
                                    <div className="absolute -left-[1.2rem] top-2 h-3 w-3 rounded-full bg-foreground"></div>
                                    <div className="absolute -left-[1rem] top-8 h-full w-px bg-border/70"></div>

                                    <p className="text-sm text-base-400 mb-1">{activity.time}</p>
                                    <h3 className="text-xl font-bold text-foreground">{activity.title}</h3>
                                    <p className="text-foreground/80 text-md mt-1 mb-4">{activity.description}</p>

                                    <div className="relative rounded-2xl overflow-hidden shadow-md mb-6">
                                        <img
                                            src={activity.imageUrl}
                                            alt={activity.title}
                                            className="w-full h-64 object-cover rounded-2xl"
                                        />
                                        <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white bg-black/50 px-2 py-1 rounded-full">
                                            <span className="text-sm font-semibold">{activity.likes}</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-gray-400 text-lg italic">No activities for this day.</div>
                        )}
                    </div>
                </div>

                {/* Map Placeholder */}
                <div className="bg-gray-200 h-full min-h-[400px] rounded-lg flex items-center justify-center text-gray-500">
                    Map placeholder
                </div>
            </div>
        </div>

    );
};

export default ItineraryLayout;