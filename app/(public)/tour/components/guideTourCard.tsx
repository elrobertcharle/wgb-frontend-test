'use client';

// import { FaXTwitter, FaLinkedinIn } from 'react-icons/fa6';
import Image from 'next/image';

export default function TeamSection() {
    return (
        <section className="px-6 py-16 sm:px-12  bg-base-400/10 rounded-2xl">
            <div className=" mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                {/* left: Team Member */}
                <div className="lg:col-span-2 flex flex-col sm:flex-row items-center gap-8">
                    {/* Avatar */}
                    <Image
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=8&w=512&h=512&q=80"
                        alt="Leslie Alexander"
                        width={320}
                        height={320}
                        className="rounded-2xl object-cover w-[320px] h-[320px]"
                    />


                    {/* Info */}
                    <div><div className="flex items-center gap-2 mb-4">
                        <h3 className="text-2xl font-semibold text-foreground">Leslie Gonzalez</h3>
                        <img src="/icons/verified.svg" alt="User Verified" className="w-7 h-7 " />
                    </div>
                        <p className="text-foreground/70 pb-2">Speak: English / Spanish</p>
                        <p className="text-foreground/70 mb-4">Lives in Downey, California</p>
                        <p className="text-foreground/90 mb-6 max-w-xl text-lg">
                            Ultricies massa malesuada viverra cras lobortis. Tempor orci hac ligula
                            dapibus mauris sit ut eu. Eget turpis urna maecenas cras. Nisl dictum.Ultricies massa malesuada viverra cras lobortis. Tempor orci hac ligula
                            dapibus mauris sit ut eu. Eget turpis urna maecenas cras. Nisl dictum.
                        </p>

                        {/* Socials */}
                        <div className="flex gap-4">
                            <a href="#" className="text-base-400 hover:text-foreground">
                                {/* <FaXTwitter className="w-5 h-5" /> */}
                            </a>
                            <a href="#" className="text-base-400 hover:text-foreground">
                                {/* <FaLinkedinIn className="w-5 h-5" /> */}
                            </a>
                        </div>
                    </div>
                </div>
                {/* Right: Intro Text */}
                <div className="lg:col-span-1 sm:border-l border-border/80 border-dashed sm:pl-8">
                    <h2 className="text-2xl sm:text-2xl font-extrabold text-foreground ">
                        Tour Guide
                    </h2>
                    <a className="py-2 flex    text-sm  text-success   hover:text-foreground  " href="/plus/ui-blocks">
                        {/* <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round" className="feather feather-shield">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                        </svg> */}
                        <div className="w-5 h-5 ">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="223.2924 167.557 70 128.001" fill="currentColor">
                                <g transform="matrix(1, 0, 0, 1, 207.29238891601562, 151.55697631835943)">
                                    <path d="m38 62c6.617 0 12-5.383 12-12s-5.383-12-12-12-12 5.383-12 12 5.383 12 12 12zm0-20c4.411 0 8 3.589 8 8s-3.589 8-8 8-8-3.589-8-8 3.589-8 8-8z" />
                                    <path d="m65 43.295v-4.947l19.75-7.994c.756-.306 1.25-1.039 1.25-1.854s-.494-1.548-1.25-1.854l-19.75-7.994v-.652c0-1.104-.896-2-2-2s-2 .896-2 2v2 17 6.295c-2.888.863-5 3.541-5 6.705v15h-30c-5.514 0-10 4.486-10 10v28.307c0 3.422 2.578 6.349 5.868 6.663 1.078.103 2.152-.072 3.132-.479v27.01c0 4.136 3.364 7.5 7.5 7.5 2.194 0 4.164-.953 5.537-2.459 1.212 1.341 2.872 2.247 4.732 2.424.239.023.478.034.716.034 1.864 0 3.676-.691 5.059-1.949 1.561-1.419 2.456-3.442 2.456-5.55v-57.501h11c4.411 0 8-3.589 8-8v-21c0-3.165-2.112-5.842-5-6.705zm13.669-14.795-13.669 5.533v-11.066zm-12.669 42.5c0 2.206-1.794 4-4 4h-13c-1.104 0-2 .896-2 2v59.5c0 .984-.418 1.928-1.146 2.591-.738.671-1.698.988-2.704.893-1.766-.169-3.149-1.803-3.149-3.72v-35.264c0-1.104-.896-2-2-2s-2 .896-2 2v35.264.236c0 1.93-1.57 3.5-3.5 3.5s-3.5-1.57-3.5-3.5v-33-7.5h13c1.104 0 2-.896 2-2s-.896-2-2-2h-13.001v-12c0-1.104-.896-2-2-2s-2 .896-2 2v23.5c0 .713-.291 1.37-.819 1.851-.527.479-1.214.706-1.933.637-1.261-.12-2.248-1.298-2.248-2.681v-28.307c0-3.309 2.691-6 6-6h32c1.104 0 2-.896 2-2v-17c0-1.654 1.346-3 3-3s3 1.346 3 3z" />
                                </g>
                            </svg>
                        </div>
                        <div className="flex flex-col">
                            <p className='pl-2 text-xs'>Guide</p>
                            <p className='pl-2 text-xs'>Verified</p>
                        </div>

                    </a>
                    <p className="text-md text-foreground/90 py-3">
                        Passionate about what we do and
                        dedicated to delivering the best results for our clients.
                        (this could be a resume of reviews generated by Ai)
                    </p>
                    <div className=" flex flex-wrap justify-between pb-4">
                        <div className="  justify-between-start">
                            <div className=" ">
                                <p className="text-sm  text-base-400  pl-3">
                                    Rating
                                </p>
                                <p className="text-xl -mt-1 text-foreground font-medium pl-3">4.9</p></div>

                        </div>
                        <div className="px-4 justify-items-start">
                            <div className=" ">
                                <p className="text-sm  text-base-400  pl-3">
                                    Tours
                                </p>
                                <p className="text-xl -mt-1 text-foreground font-medium pl-3">34</p>
                            </div>

                        </div>
                        <div className="px-4  justify-items-start">
                            <div className=" ">
                                <p className="text-sm text-base-400  pl-3">
                                    Reviews
                                </p>
                                <p className="text-xl  -mt-1 text-foreground font-medium pl-3">200</p>
                            </div>

                        </div>


                    </div>

                    <p className='text-sm text-foreground/70'>To help protect you, always use WeGoBirding to send money and communicate with hosts.</p>
                </div>
            </div>
        </section>
    );
}
