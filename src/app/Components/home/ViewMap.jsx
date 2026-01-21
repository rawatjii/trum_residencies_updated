"use client"
import React, { useState } from 'react';
import Heading from '@/app/utils/Heading';
import Bordered_button from '@/app/utils/Bordered_button';
import MapModal from '@/app/utils/MapModal';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";


export default function ViewMap() {
  let basePath = process.env.NEXT_PUBLIC_BASE_PATH
  const [isMapOpen, setIsMapOpen] = useState(false);


  return (
    <section className="relative lg-py-0 lg:pb-[0] pb-section" id="location-map">
      <img src={basePath + '/ring_blob.svg'} alt="" className='absolute lg:hidden block left-[-30px] z-[-1] top-[-228px]' height={'200'} width={'200'} />
      <div className='custom_container relative' >
        <div className='grid md:grid-cols-6 grid-cols-1  gap-x-[50px] gap-y-4'>
          <div className='col-span-3  m-auto'>
            <div className='content_container'>
              <div className='heading_container base:w-[60%] lg:w-[90%]  text-start'>
                <Heading heading={"At the Heart of Connectivity"} classNames="md:text-start text-center" />
              </div>
              <p className='md:my-10  my-5 lg:pe-[100px]'>At Noida’s epicentre, Trump Towers commands a coveted address — minutes from Delhi, expressways, business hubs, and lifestyle destinations — setting the new benchmark for connectivity, prestige, and urban convenience.</p>
              <button
                onClick={() => setIsMapOpen(true)}
                className="lg:inline-flex hidden border-y-2 border-primary-color px-8 z-[1] py-3 call_now_btn tracking-[2px] inline-flex text-[#C7C7C7]"
              >
                View Map
              </button>
            </div>    
          </div>
          <div className='col-span-3 lg:text-start text-center'>
            <img src={basePath + '/map/map.svg'} alt="" className='w-full' height={'900'} width={'1200'} />
            <img src={basePath + "/circle_blob.webp"} alt="background blob" height={800} width={800} className='absolute z-[-1] lg:hidden none  bottom-[-20px] left-[-40px] opacity-[0.2]' />
            <button className={"md:hidden block lg:mt-0 mt-10 border-y-2 border-primary-color px-8 z-[1] py-3 call_now_btn tracking-[2px] inline-flex text-[#C7C7C7]"} onClick={() => setIsMapOpen(true)}>
              View Map
            </button>
          </div>
        </div>
      </div>
      {/* <MapModal isOpen={isMapOpen} onClose={() => setIsMapOpen(false)}>
        <img src={basePath + '/right_map.webp'} alt="" className='w-full' height={'900'} width={'1200'} />
      </MapModal> */}

      <Lightbox
        open={isMapOpen}
        plugins={[Zoom]}
        close={()=>setIsMapOpen(false)}
        slides={[
          {
            src:"/assets/images/map/map.svg",
            alt: "image 1",
          },
        ]}
        loop={false}  
      />

    </section>
  );
}
