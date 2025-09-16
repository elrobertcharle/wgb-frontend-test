import Link from 'next/link'
import Image from 'next/image'
import Illustration from '@/public/images/hero-illustration.svg'
import Avatar01 from '@/public/images/avatar-01.jpg'
import Avatar02 from '@/public/images/avatar-02.jpg'
import Avatar03 from '@/public/images/avatar-03.jpg'
import Avatar04 from '@/public/images/avatar-04.jpg'
import Button from './button'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0 bg-linear-to-b from-indigo-100 to-white pointer-events-none -z-10" aria-hidden="true" />

      {/* Illustration */}
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2 pointer-events-none -z-10" aria-hidden="true">
        <Image src={Illustration} className="max-w-none" priority alt="Hero Illustration" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pt-28 pb-8 md:pt-36 md:pb-16">
          {/* Hero content */}
          <div className="max-w-lg text-center md:text-left">
            {/* Copy */}
            <h2 className="text-4xl text-base-content font-semibold  ">
              Resources that we take <br className="geist-hide-on-mobile" />{" "}  care of and work with.
            </h2>

            <p className="text-xl text-base-400 mt-4 mb-8 max-w-lg">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Id, aspernatur? Exercitationem deleniti consequatur odit facere. Molestias nulla totam aliquid adipisci blanditiis ipsam architecto, iusto, consectetur esse.
            </p>
            {/* Button + Avatars */}
            <div className="sm:flex sm:items-center sm:justify-center md:justify-start space-y-6 sm:space-y-0 sm:space-x-5">
              <div>
                {/* <Link className="btn rounded-3xl text-white bg-indigo-500 hover:bg-indigo-600 shadow-xs" href="/post-a-job">
                  Book now - $299
                </Link> */}
                <Button variant="solid" size="lg">Book now - $299</Button>
              </div>
              <div className="sm:flex sm:items-center sm:justify-center space-y-2 sm:space-y-0 sm:space-x-3">
                <div className="inline-flex -space-x-3 -ml-0.5">
                  <Image
                    className="rounded-full border-2 border-base-200 box-content"
                    src={Avatar01}
                    width={32}
                    height={32}
                    alt="Avatar 01"
                  />
                  <Image
                    className="rounded-full border-2 border-base-200 box-content"
                    src={Avatar02}
                    width={32}
                    height={32}
                    alt="Avatar 02"
                  />
                  <Image
                    className="rounded-full border-2 border-base-200 box-content"
                    src={Avatar03}
                    width={32}
                    height={32}
                    alt="Avatar 03"
                  />
                  <Image
                    className="rounded-full border-2 border-base-200 box-content"
                    src={Avatar04}
                    width={32}
                    height={32}
                    alt="Avatar 04"
                  />
                </div>
                <div className="text-sm text-base-400 font-medium">
                  Booked by <span className="text-primary">100K+</span> people
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}