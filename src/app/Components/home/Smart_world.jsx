import React from 'react';
import Image from 'next/image';

export default function Smart_world() {
    let basePath=process.env.NEXT_PUBLIC_BASE_PATH;

  return (
    <section className='py-section relative lg:black_texture_three bg-[#181615]' id="about-developer">
        <div className='custom_container'>
            <div className='grid lg:grid-cols-12 gap-[50px]'>
                <div className='col-span-4 m-auto lg:order-[0] order-[1]'>
                     <p className='mb-[10px]'>Over a decade and a half, M3M India has quickly risen as one of India’s most dynamic and innovative real estate developers, built on the values of ethical governance, transparency, commitment, and passion for excellence.</p>

                     <p className='mb-[10px]'>With a forward-looking vision crafted by its visionary founders, M3M India has become a transformative force in the luxury residential and retail real estate sector. With an impressive portfolio of over 57 projects. Today, M3M stands as a symbol of sophistication and innovation, setting new benchmarks across India.</p>

                     <p className='mb-[10px]'>Backed by a robust land bank of 3,000 acres and a customer base exceeding 1,20,000- M3M’s vertically integrated model ensures streamlined processes, cost-efficiency, and quality control, giving the brand a strong competitive advantage.</p>
                </div>
                <div className='col-span-4'>
                    <img src={basePath+'/smart_world_banner.webp'} className='rounded-md  w-full' alt='smart world' height={'86'} width={'400'}/>
                </div>
                <div className='col-span-4  lg:order-[1] order-[-2]'>
                    <div className='flex flex-col justify-between h-full relative lg:place-items-end'>
                    <img src={basePath+"/circle_blob.webp"} alt="building blob" height={800} width={800} className='lg:hidden block absolute  left-[-80px] top-[-140px] opacity-[.4] w-full  w-[38%]' /> 
                    <img src={basePath+'/logo_smart_world.webp'}  className='lg:w-[300px]  w-[200px] lg:mx-[0] mx-auto'  alt='smart world' height={'589'} width={'300'}/> 
                <div className='custom-text-gradient uppercase lg:text-right text-center lg:mt-o mt-[30px] tracking-[2] text-[18px] lg:text-[34px] font-[300] md:tracking-[2] tracking-[1px] changed-font'>
                Shaping Dreams Into Masterpieces
                    </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}
