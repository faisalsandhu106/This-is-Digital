import React from 'react'
import { easeOut, motion } from 'motion/react';
import SEO from '../Components/SEO';

/*------------------------------------Motion Animation--------------------------------------*/
const imageAnimation = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0
  },
};

/*------------------------------------Motion Animation--------------------------------------*/

const AboutPage = () => {
  return (
    <>
      <SEO title="About | this is digital" desc="This is About Page Our Website this is digital" />

      <section className='grid xs:grid-cols-1 lg:grid-cols-3 xs:gap-6 lg:gap-0 w-full h-auto overflow-hidden xs:pt-10 md:pt-16 lg:pt-20 xl:pt-14 xs:pb-10 md:pb-14 lg:pb-20 xl:pb-24'>
        <div className='flex items-start justify-center flex-col col-span-2 xs:px-4 md:px-10 lg:px-10 xl:px-20 2xl:px-28'>
          <motion.div
            initial={{ opacity: 0, y: 17 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            viewport={{ once: true, }}>
            <div className='flex items-center gap-2 mb-4'>
              <div className='w-3 h-3 rounded-full bg-[#00EB8F]'></div>
              <p className='xs:text-[16.5px] md:text-[18px] font-normal'>Our Work</p>
            </div>
            <h1 className=' xs:text-[27px] md:text-[30px] lg:text-[35px] xl:text-[40px] leading-[1.30]'>
              Big agency thinking and experience, delivered through a fully flexible model.
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.4 }}
            viewport={{ once: true, }}
          >
            <p className='py-6 xs:text-[16.2px] md:text-[17.5px] font-normal md:text-gray-800 tracking-[0.1px] leading-[1.6]'>
              Our approach to digital is a little different.
              <br />
              Big agency thinking and experience, delivered through a fully flexible, consultative and channel management model. We are results focused, delivering value and immediate commercial gain. We aim to be a long term business partner – dependable, knowledgeable and great to work with. This is Digital.
            </p>
          </motion.div>
        </div>
        <motion.div
          initial={"hidden"}
          animate={"show"}
          variants={imageAnimation}
          viewport={{ once: true, }}
          className='flex items-start justify-end flex-nowrap gap-3 w-auto overflow-hidden'>
          <div className='flex items-end justify-start flex-col gap-5 w-[70%] h-auto overflow-hidden'>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.5, delay: 0.2, ease: easeOut }}
              className='w-[75%] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-77.webp" alt="" />
            </motion.div>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.43, delay: 0.25, ease: easeOut }}
              className='w-[96%] overflow-hidden '>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-43.webp" alt="" />
            </motion.div>
          </div>
          <motion.div className='flex items-end justify-start flex-col gap-5 w-[25%] h-auto overflow-hidden'>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.46, delay: 0.3, ease: easeOut }}
              className='w-[90%] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-42.webp" alt="" />
            </motion.div>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.49, delay: 0.45, ease: easeOut }}
              className='w-[90%] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-66.webp" alt="" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section></>
  )
}

export default AboutPage