import React from "react";
import ImageCarousel from "./imageCarousel";

const images = [
    { imageUrl: "https://images.unsplash.com/photo-1576085898323-218337e3e43c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&id=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Bird 1" },
    { imageUrl: "https://images.unsplash.com/photo-1576085898323-218337e3e43c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&id=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Bird 2" },
    { imageUrl: "https://images.unsplash.com/photo-1576085898323-218337e3e43c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&id=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Bird 3" },
    { imageUrl: "https://images.unsplash.com/photo-1576085898323-218337e3e43c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&id=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Bird 4" },
    { imageUrl: "https://images.unsplash.com/photo-1576085898323-218337e3e43c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&id=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Bird 5" },
    { imageUrl: "https://images.unsplash.com/photo-1576085898323-218337e3e43c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&id=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Bird 6" },
    { imageUrl: "https://images.unsplash.com/photo-1576085898323-218337e3e43c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&id=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Bird 7" },
    { imageUrl: "https://images.unsplash.com/photo-1576085898323-218337e3e43c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&id=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Bird 8" },
];

export default function ExpectedCard() {
    return (
        <section className=" ">
            <div className="max-w-6xl mx-auto px-4 text-center pb-10">
                <h2 className="text-4xl text-foreground">
                    What we expected <span className="text-foreground">to see.</span>
                </h2>
                <p className="mt-2 text-3xl text-foreground/60">
                    what we have seen on other tours
                </p>

                <div className="mt-10 flex flex-wrap justify-center ">
                    <div className="px-6 py-4 justify-items-start">
                        <div className=" border-l-2 border-base-100"><p className="text-2xl  text-foreground pl-3">213</p></div>
                        <p className="text-sm text-gray-500  pl-3">
                            Species
                        </p>
                    </div>
                    <div className="px-6 py-4 justify-items-start">
                        <div className=" border-l-2 border-base-100"><p className="text-2xl text-foreground pl-3">90%</p></div>
                        <p className="text-sm text-gray-500  pl-3">
                            Seen
                        </p>
                    </div>
                    <div className="px-6 py-4 justify-items-start">
                        <div className=" border-l-2 border-base-100"><p className="text-2xl  text-foreground pl-3">60%</p></div>
                        <p className="text-sm text-gray-500  pl-3">
                            Heard
                        </p>
                    </div>
                    <div className="px-6 py-4 justify-items-start">
                        <div className=" border-l-2 border-base-100"><p className="text-2xl  text-foreground pl-3">100+</p></div>
                        <p className="text-sm text-gray-500  pl-3">
                            Tours Made
                        </p>
                    </div>

                </div>
            </div>
            <ImageCarousel items={images} />
            <div className="max-w-6xl mx-auto pt-5 text-center">
                <p>See all species for this tour. and trip report</p>
            </div>
        </section>
    );
}
