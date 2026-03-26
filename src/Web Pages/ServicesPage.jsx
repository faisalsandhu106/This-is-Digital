import React from 'react'
import { easeOut, motion } from 'motion/react';
import { FaLongArrowAltRight } from "react-icons/fa";
import SEO from '../Components/SEO';

const bestWays = [
  {
    key: '1',
    title: 'Digital Strategy',
    para: 'Commercially-focused digital strategies. Understanding your business objectives and audience, then defining the role of digital.',
  },
  {
    key: '2',
    title: 'Paid Search',
    para: 'Paid search solutions that deliver tangible results. Our emphasis is on strategy underpinned by bespoke automated frameworks.',
  },
  {
    key: '3',
    title: 'Paid Social',
    para: 'Performance-focused paid social activity. Data-driven audience creation and targeting supported by rapid optimisation.',
  },
  {
    key: '4',
    title: 'CRO/UX',
    para: 'Complex CRO and UX strategies built on insights and data, designed to deliver consistent, significant growth.',
  },
  {
    key: '5',
    title: 'SEO',
    para: 'Advanced technical SEO solutions, in-depth keyword analysis, content strategies, and site migration.',
  },
  {
    key: '6',
    title: 'Data & Analytics',
    para: 'Data and analytics to measure campaign performance at every touchpoint of the user journey to make business decisions with impact.',
  },
  {
    key: '7',
    title: 'Content Strategy',
    para: 'Bespoke content strategies that speak to your customers above your competitors are each stage of the buyer journey.',
  },
  {
    key: '8',
    title: 'Email',
    para: 'Email Strategies that use advanced eCRM techniques to deliver uplift and let you speak directly to your customers.',
  },
  {
    key: '9',
    title: 'Affiliate Marketing',
    para: 'Achieve sustainable lead generation at low cost with full support across all aspects of affiliate marketing.',
  },
  {
    key: '10',
    title: 'Programmatic Display',
    para: 'Bid on a huge pool of ad space opportunities, all highly relevant to your brand, with AI-led programmatic display advertising.',
  },
  {
    key: '11',
    title: 'Digital PR',
    para: 'Digital PR, link acquisition, blogger and influencer outreach. We put your brand in front of people who can make a difference.',
  },
  {
    key: '12',
    title: 'Marketplaces',
    para: 'Put your business in front of people who are ready to buy with digital marketplaces.',
  },
]

//* Motion Animation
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

const ServicesPage = () => {
  return (
    <>
      <SEO title="Services | this is digital" desc="This is Services Page Our Website this is digital" />

      <section className='grid xs:grid-cols-1 lg:grid-cols-3 xs:gap-6 lg:gap-0 w-full h-auto overflow-hidden xs:pt-10 md:pt-16 lg:pt-20 xl:pt-14 xs:pb-10 md:pb-14 lg:pb-20 xl:pb-24'>
        <motion.div
          initial={"hidden"}
          animate={"show"}
          variants={imageAnimation}
          viewport={{ once: true, }}
          className='flex gap-3 w-auto xs:order-2 lg:order-1'>
          <div className='flex flex-col w-auto gap-3'>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.4, delay: 0.1, ease: easeOut }}
              className='xs:w-[100px] md:w-[150px] lg:w-[110px] xl:w-[120px] xs:h-[280px] md:h-[380px] lg:h-[270px] xl:h-[330px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-201.webp" alt="" />
            </motion.div>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.43, delay: 0.2, ease: easeOut }}
              className='xs:w-[100px] md:w-[150px] lg:w-[110px] xl:w-[120px] xs:h-[130px] md:h-[150px] lg:h-[140px] xl:h-[140px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-159.webp" alt="" />
            </motion.div>
          </div>
          <div className='flex flex-col gap-3'>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.46, delay: 0.3, ease: easeOut }}
              className='xs:w-[180px] md:w-[260px] lg:w-[170px] xl:w-[260px] xs:h-[150px] md:h-[180px] lg:h-[140px] xl:h-[170px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-136.webp" alt="" />
            </motion.div>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.49, delay: 0.45, ease: easeOut }}
              className='xs:w-[200px] md:w-[320px] lg:w-[180px] xl:w-[270px] xs:h-[260px] md:h-[360px] lg:h-[280px] xl:h-[320px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-212.webp" alt="" />
            </motion.div>
          </div>
        </motion.div>
        <div className='flex items-start justify-start flex-col col-span-2 xs:px-4 md:px-10 md:pr-5 lg:px-5 lg:pl-0 xl:px-7 xs:order-1 lg:order-2'>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            viewport={{ once: true, amount: 0 }}
            className='xs:w-[100%] md:w-[90%] lg:w-[100%] xl:w-[80%]'>
            <div className='flex items-center gap-2 mb-4'>
              <div className='w-3 h-3 rounded-full bg-[#00EB8F]'></div>
              <p className='xs:text-[16px] md:text-[17px] font-normal'>
                Our Services
              </p>
            </div>
            <h1 className='xs:text-[30px] md:text-[32px] lg:text-[35px] xl:text-[40px] leading-[1.2] '>
              We make significant improvements to each client’s digital presence every day.
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.5 }}
            viewport={{ once: true, amount: 0 }}
            className='xs:mt-2 md:mt-3 xl:mt-5 py-5 xs:text-[16.2px] md:text-[17.5px] font-normal md:text-gray-800 tracking-[0.1px] xs:leading-[25.5px] md:leading-[28px]'>
            <p>
              Our digital performance solutions target a range of channels and services in the digital space. From strategic digital consultancy to granular in-channel management, our team combines years of experience and an extensive portfolio of skills to make waves in your digital space and produce results.
            </p>
            <br />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.6 }}
              viewport={{ once: true, amount: 0 }}
            >
              Our range of services is designed to support brands with multi-faceted digital strategies. No two businesses are the same so we put together bespoke solutions every time. Our Data and Analytics projects underpin everything we deliver and come as part of almost every digital strategy. Browse our services here or get in touch to find out what we could do for you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className='flex flex-col xs:px-4 md:px-10 lg:px-16 xl:px-28 py-16 w-full h-auto'>
        <div className='relative flex flex-col xs:items-center md:items-start'>
          <h1 className='text-[1.9em] font-medium text-gray-900'>
            What we do best
          </h1>
          <h1 className='text-[1.4em] tracking-[0.1px] font-serif font-normal mt-[-4px] text-[#767676]'>
            Our Services
          </h1>
        </div>
        <div className='grid xs:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 xs:gap-16 md:gap-16 lg:gap-20 xl:gap-24 pt-20 pb-10 w-full h-auto'>
          {
            bestWays.map((item, idx) => {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true, amount: 0.8 }}
                  className='flex flex-col xs:items-center md:items-start justify-start xs:gap-3 lg:gap-4 '>
                  <div className='w-3 h-3 rounded-full bg-[#00EB8F]'></div>
                  <div className='text-[1.75em] font-serif text-gray-950'>
                    <h1>{item.title}</h1>
                  </div>
                  <div className='text-[1.07em] font-normal leading-[1.5] xs:text-center md:text-start'>
                    <p>{item.para}</p>
                  </div>
                  <div className='flex items-center justify-center text-nowrap gap-1 mt-3'>
                    <p className='text-[1.22rem] font-medium md:text-gray-800'>
                      Learn more
                    </p>
                    <button id='button-animation' className='flex items-center justify-center ml-5 w-14 h-7 text-[17px] rounded-full border-[1px] border-gray-500'>
                      <FaLongArrowAltRight className=' text-xl z-[2] text-gray-900' />
                    </button>
                  </div>
                </motion.div>
              )
            })}
        </div>
      </section>
      <section className='py-6 bg-black overflow-hidden'>
        <div className='w-full h-auto'>
          <motion.div
            initial={"hidden"}
            whileInView={"show"}
            variants={imageAnimation}
            viewport={{ once: true, }}
            className='flex flex-col items-center justify-center gap-16 xs:py-16 xl:py-20 w-full h-auto text-white bg-black'>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.46, delay: 0.1, ease: easeOut }}
              className='text-center font-medium text-[2rem] leading-[1.4]'>
              <h1>
                We’re trusted by some <br /> great brands.
              </h1>
            </motion.div>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.48, delay: 0.2, ease: easeOut }}
              className='flex items-center justify-center flex-wrap xs:gap-8 lg:gap-12 w-full h-auto'>
              <img className='w-32 h-auto ' src="./pic/ryman-logo-white.webp" alt="" />
              <img className='w-32 h-auto ' src="./pic/brittany-logo-white.webp" alt="" />
              <img className='w-32 h-auto ' src="./pic/footasylum-logo-white.webp" alt="" />
              <img className='w-32 h-auto ' src="./pic/boux-logo-white.webp" alt="" />
            </motion.div>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.5, delay: 0.35, ease: easeOut }}
              className='flex items-center justify-center gap-2 px-4'>
              <div className='md:mr-1 w-12 h-12 rounded-full overflow-hidden'>
                <img className='w-full h-full object-cover' src="./pic/Peachy_20250207_105200067.jpg" alt="" />
              </div>
              <p className='xs:text-[14px] md:text-[15px] lg:text-[16px] font-medium'>Want to join them?</p>
              <button id='button-animation' className='flex items-center justify-center gap-2 ml-4 w-40 h-9 rounded-full border-[1px] border-gray-200'>
                <p className='z-[2]'>Get in touch</p>
                <FaLongArrowAltRight className='text-xl z-[2]' />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default ServicesPage