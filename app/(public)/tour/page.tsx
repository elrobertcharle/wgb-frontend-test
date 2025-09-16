
// import SearchBarWrapper from '@/components/ui/SearchClientWrapper';

import TourItemDetail from "./components/tourDetailItem";

const Sticky = require('sticky-js')

// import ReviewCarousel from "../review/components/reviewCarousel";
import SplitIncludeOrNot from "./components/splitIncludeOrNot";
import ItineraryLayout from "./components/itineraryLayout";
import TourHero from "./components/tourHero";
import Overview from "./components/overview";
import TopBirds from "./components/topBirds";
import GuideTourCard from "./components/guideTourCard";
import TourGrading from "./components/tourGrading";
import InfoSwitcher from "./components/infoSwitcher";

// import SearchBar from "@/components/ui/searchBar";
// import SearchClientWrapper from '@/components/ui/SearchClientWrapper';


const dummySuggestions = [
    'Birding Panama',
    'Birding Colombia',
    'Wildlife Amazon',
    'Photography Kenya',
    'Jungle Trekking Peru',
    'Bird Checklist Mexico'
];

export const metadata = {
    title: "Home - Open PRO",
    description: "Page description",
};

const items = [
    {
        imageUrl: '/images/111.jpg',
        name: 'Backpack',
    },
    {
        imageUrl: '/images/222.jpg',
        name: 'Jacket',
    },
    {
        imageUrl: '/images/333.jpg',
        name: 'Hiking Shoes',
    },
    {
        imageUrl: '/images/444.jpg',
        name: 'Hiking Shoes',
    },
    {
        imageUrl: '/images/555.jpg',
        name: 'Hiking Shoes',
    },
    {
        imageUrl: '/images/404.jpg',
        name: 'Jacket',
    },
    {
        imageUrl: '/images/1.png',
        name: 'Hiking Shoes',
    },
];
const itemstg = [
    {
        icon: '/icons/svgs/birding.svg',
        title: 'Birding Ease',
        description: 'Moderate. Most species provide good visuals in open conditions but get trickier within forested environments. Some species are low density or require dedicated/repeated effort to find.',
    },
    {
        icon: '/icons/svgs/lodging.svg',
        title: 'Accommodation',
        description:
            'On our tour of Madeira, we use comfortable-graded hotels, comparable to three-star standard, chosen based on location and authenticity. We use smaller, family-run hotels that might not offer the same luxuries as larger chain hotels as for example tea and coffee facilities but do guarantee a warm welcome and a comfortable space to relax after a day of walking. Facilities are generally good, and the majority of our hotels have a swimming pool, bar and restaurant.',
    },
    {
        icon: '/icons/svgs/phisicallevel.svg',
        title: 'Walking / Trails',
        description: 'Modereate. Fit hikers will find the walks a satisfying day out, while less-fit hikers will find them challenging but manageable. This trip is appropriate for seasoned and first-time hikers who enjoy walking and have good balance. It is not suitable for those with recurring hip or knee problems or those unstable on their feet.',
    },
    {
        icon: '/icons/svgs/lodging.svg',
        title: 'Food / Drinking',
        description: 'The costs for meals may vary depending upon location, type of restaurant and number of courses eaten and so the prices given are an average guide. Local restaurants located off the beaten track may be less expensive, whereas an upmarket restaurant located in the centre of a major city may charge more.',
    },
];


// import PageIllustration from "@/components/page-illustration";
// import Hero from "@/components/hero-home";
// import Workflows from "@/components/workflows";
// import Features from "@/components/features";
// import Pricing from "@/components/pricing-home";
// import SplitCarousel from "@/components/split-carousel";
// import Cta from "@/components/cta";

export default function Tour() {



    return (
        <>
            {/* <HeroSplit
                imageUrl="https://images.unsplash.com/photo-1480044965905-02098d419e96?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            /> */}
            <TourHero />

            {/* <div className="flex flex-col gap-4 mt-14 border-t border-border/60 border-dashed pt-14"></div> */}

            <div className=" max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-20">
                <Overview />
            </div>

            <div className="pt-15 pb-15 bg-base-100 w-full">
                <TopBirds
                    title="Unleash your next adventure"
                    description="Explore our full collection of hiking gear and accessories—everything you need for your next journey is here."
                    items={items}
                />
                {/* <ExpectedCard /> */}
            </div>

            <div className=" max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-20">
                <SplitIncludeOrNot />
            </div>

            {/* Itinerary*/}
            <div className="pt-8 p-4  w-full">

                <ItineraryLayout />
            </div>
            <div className="relative z-10">
                {/* <SearchBar /> */}
                {/* <MapComponent /> or TourItemDetail, or MapContainer */}
            </div>
            <div className=" max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-20">
                <InfoSwitcher />
            </div>

            {/* <TourGrading
                heading="Tour Grading"
                subheading="Tour grading refers to the system used to classify tours based on their difficulty, typically indicating the physical and technical demands required for participation."
                items={itemstg}
            /> */}
            <div className="p-8">
                <GuideTourCard />
            </div>

            <div className="w-full mt-14">
                {/* <ReviewCarousel /> */}
            </div>
            <div className="pt-10">
                <div className="text-5xl">Similar tours</div>
                <div className="">List of the others tours here</div>

            </div>




        </>
    );
}
