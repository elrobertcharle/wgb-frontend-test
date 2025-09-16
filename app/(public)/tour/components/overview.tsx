'use client'

import { useEffect } from 'react';
import TemperatureColorBar from './tempBar';
import TourItemDetail from './tourDetailItem';

const Sticky = require('sticky-js');

export default function StickyOverviewSection() {
    useEffect(() => {
        const timeout = setTimeout(() => {
            const sticky = new Sticky('[data-sticky]', { marginTop: 30 });
        }, 100);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="px-8">
            <div className="line-y mt-12 grid gap-x-20 sm:mt-12 lg:mt-30 lg:grid-cols-[2.5fr_2.5fr] md:pb-15">
                {/* Sticky column */}
                <div
                    data-sticky
                    className="max-w-3xl lg:sticky top-[30px] h-fit lg:block hidden"
                >
                    <h1 className="text-3xl lg:text-4xl font-semibold text-base-content mb-10">
                        Experience the world of birds of prey and owls at the York Bird of Prey Centre with this entry ticket.
                    </h1>
                    <p className="text-base lg:text-xl text-base-400 mb-6">
                        We get views of the wildlife of the salt marsh that people almost never have an opportunity to see. We sail daily from April until October so we always know where we are likely to see the most interesting birds and with 25 years of experience running these tours we know where we are likely to have the best trip.
                    </p>
                    <div className="pt-10">
                        <TemperatureColorBar />
                    </div>
                </div>

                {/* Details column */}
                <div className="grid grid-cols-1 grid-rows-[2fr_auto] sm:pl-20 max-w-lg">
                    <div className="flex flex-col gap-10">
                        <TourItemDetail
                            imageUrl="/icons/svgs/phisicallevel.svg"
                            title="Overal Physical level"
                            description="Moderated. Can be a tiring tour but is suitable for most birding interest levels."
                        />
                        <TourItemDetail
                            imageUrl="/icons/svgs/lodging.svg"
                            title="Lodging level"
                            description="Mostly comfortable, hot water availability can be variable at some lodges. Some lodges may experience maintenance issues."
                        />
                        <TourItemDetail
                            imageUrl="/icons/svgs/photograph2.svg"
                            title="Photographic Opportunities"
                            description="Reasonable, quite a few skulking species. No dedicated hides or feeders."
                        />
                        <TourItemDetail
                            imageUrl="/icons/svgs/birding.svg"
                            title="Ease of Birding"
                            description="Moderate. Several skulking species, mostly searched for from the road edge or short trails."
                        />
                        <TourItemDetail
                            imageUrl="/icons/svgs/climate.svg"
                            title="Expected Climate"
                            description="Warm to hot and humid. Lorem Ipsum is simply dummy text of the printing."
                        />
                        <TourItemDetail
                            imageUrl="/icons/svgs/forest.svg"
                            title="Habitats Covered"
                            description="Montane forest, Afro-alpine moorland, Acacia savanna, Rift Valley lakes, semi-desert"
                        />
                        <TourItemDetail
                            imageUrl="/icons/svgs/food.svg"
                            title="Food"
                            description="Food diversity is limited in many areas. Accommodation in the south is basic and it can be very hot."
                        />
                        <TourItemDetail
                            imageUrl="/icons/svgs/atractions.svg"
                            title="Other Attractions"
                            description="Pristine forests, unspoiled reefs, snorkeling, swimming, and visiting remote, little explored islands."
                        />

                    </div>
                </div>
            </div>
        </div>
    );
}
