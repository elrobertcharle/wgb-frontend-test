import PositiveNegativeList from "@/components/itemsList";
import React from "react";

const itemsp = [
    { text: 'Vuelos con KLM', isPositive: true },
    { text: '12 noches', isPositive: true },
    { text: 'Sin desayuno incluido', isPositive: true },
    { text: 'Alquiler SUV durante 12 días', isPositive: true },
    { text: 'Varias comidas y actividades', isPositive: true }, { text: 'Varias comidas y actividades', isPositive: true }, { text: 'Varias comidas y actividades', isPositive: true },
];

const itemsn = [
    { text: 'Vuelos con KLM', isPositive: false },
    { text: '12 noches', isPositive: false },
    { text: 'Sin desayuno incluido', isPositive: false },
    { text: 'Alquiler SUV durante 12 días', isPositive: false },
    { text: 'Varias comidas y actividades', isPositive: false },
];

export default function SplitIncludeOrNot() {
    return (
        <div className="flex flex-col w-full items-center mt-14  pt-14 border-border/60 border-dashed border-b">
            <div className="max-w-3xl items-center">
                <p className="text-3xl lg:text-4xl  font-semibold text-foreground mb-4 text-center">Handle a variety of birds of prey and owls, and watch interactive flying shows.</p>
            </div>
            <div className="w-full flex flex-col ">

                {/* Sticky Header */}
                <div className="sticky top-0 bg-base-100 z-20 pt-15 grid md:grid-cols-3 grid-cols-1 gap-x-10">
                    <div className=" items-end border-border/60 border-dashed  md:border-r pb-10 pr-4 h-30 hidden sm:block ">
                        <div className="text-4xl font-medium text-foreground">What is Included</div>
                    </div>
                    <div className="items-end border-border/60 border-dashed  md:border-r pb-10 pr-4 h-30 hidden sm:block ">
                        <div className="text-4xl font-medium text-foreground">What is not Included</div>
                    </div>
                    <div className="items-end border-border/60 border-dashed  pb-10 h-30 hidden sm:block ">
                        <div className="text-4xl font-medium text-foreground">What to bring</div>
                    </div>
                </div>

                {/* Content Columns */}
                <div className="grid md:grid-cols-3 grid-cols-1 gap-x-10 ">
                    <div className="flex flex-col border-border/60 md:border-r border-dashed">
                        <div className=" sm:hidden pb-8  text-4xl font-normal text-foreground">What is  Included</div>
                        <PositiveNegativeList items={itemsp} />
                    </div>
                    <div className="flex flex-col border-border/60 md:border-r border-dashed">
                        <div className="sm:hidden pb-8 text-4xl font-normal text-foreground">What is not Included</div>
                        <PositiveNegativeList items={itemsn} />
                    </div>
                    <div className="flex flex-col">
                        <div className="sm:hidden pb-8 text-4xl font-normal text-foreground">What to bring</div>
                        <PositiveNegativeList items={itemsp} />
                    </div>
                </div>
            </div>
        </div>
    );
}
