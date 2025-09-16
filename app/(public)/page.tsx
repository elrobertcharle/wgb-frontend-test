export const metadata = {
  title: 'Home - JobBoard',
  description: 'Page description',
}
import Button from '@/components/button'
import Hero from '@/components/hero'
// import Hero from '@/components/hero'
import PressLogos from '@/components/press-logos'
// import Sidebar from '@/components/sidebar'
import Testimonials from '@/components/testimonials'

import { ImageUploader } from '@/components/ImageUploader';

export default function Home() {
  return (
    <>
    <ImageUploader/>
      <Hero />
      {/* <PressLogos /> */}

      {/*  Page content */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 ">
          <div className="py-8 md:py-16">
            <div className="md:flex md:justify-between" data-sticky-container>

              {/* <Sidebar /> */}



            </div>
          </div>
        </div>
      </section>
    </>
  )
}
