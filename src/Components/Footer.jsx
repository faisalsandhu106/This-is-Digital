import React from 'react'
import { easeOut, motion } from 'motion/react';
import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className='relative flex flex-col w-full h-auto'>
      <div className='w-full'>
        <div className='flex items-center justify-center absolute top-0 left-0 w-full h-auto'>
          <div className='relative xs:w-[88%] xs:h-[220px] md:h-[280px] lg:w-[75%] lg:h-[320px] xl:w-[65%] xl:h-[370px] bg-gray-700 overflow-hidden'>
            <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-239.webp" alt="" />
            <div className='flex flex-col items-center justify-center text-center px-1 w-full h-full absolute top-0 left-0 text-white bg-[#0000006e]'>
              <div className='xs:text-[18px] md:text-[25px] lg:text-[32px] xl:text-[30px] font-normal tracking-[0.1px] xs:leading-[23px] md:leading-[39px] lg:leading-[47px] xl:leading-[42px]'>
                <p>Call Demie on +44(0)161 509 0777 or email demie@thisisdigital.co.uk to discuss how we can help.</p>
              </div>
              <div className='flex items-center justify-center xs:gap-1 md:gap-3 xs:mt-2 md:mt-8'>
                <div className='mr-1 xs:w-11 xs:h-11 md:w-14 md:h-14 rounded-full overflow-hidden'>
                  <img className='w-full h-full object-cover' src="./pic/faisal-img.jpeg" alt="img" />
                </div>
                <p className='xs:text-[15px] md:text-[18px] lg:text-[19px] leading-[15px] font-normal'>Sound good?</p>
                <button id='button-animation' className='flex items-center justify-center gap-2 px-2 py-2 rounded-full border-[1px] border-gray-50'>
                  <p className='z-[2] xs:text-[13px] md:text-[17px] text-wrap leading-[14px]'>Request a callback</p>
                  <FaLongArrowAltRight className='text-xl z-[2]' />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='flex flex-col justify-start w-full h-auto xs:mt-[130px] md:mt-[170px] lg:mt-[220px] xs:pt-[130px] md:pt-[140px] xl:pt-[180px] xs:px-4 md:px-14 lg:px-0 text-white bg-black'>
        <div className='flex items-start xs:justify-between lg:justify-around xl:justify-center flex-wrap xl:gap-28 xs:py-5 md:py-10 lg:py-12 w-full h-auto'>
          <motion.div
            initial={{ opacity: 0, }}
            whileInView={{ opacity: 1, }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
            className='flex flex-col xs:items-center lg:items-start justify-start xs:pb-2 md:pb-0 xs:pt-10 md:pt-12 lg:pt-0 xs:w-full lg:w-[24%] h-auto xs:order-5 lg:order-1'>
            <p className='xs:text-[20px] md:text-[27px] lg:text-[31px] xl:text-[33px] font-normal tracking-[0.1px] xs:leading-[40px] md:leading-[15px] lg:leading-[41px] xl:leading-[44px]'>
              Become our partner today
            </p>
            <div className='flex items-center justify-center gap-4 md:mt-7'>
              <p className='z-[2] xs:text-[18px] md:text-[20px] lg:text-[20px] xl:text-[18px] font-normal tracking-[0.1px] text-nowrap'>Let's talk</p>
              <button id='button-animation' className='flex items-center justify-center gap-2 px-6 py-[6px] rounded-full border-[1px] border-gray-50'>
                <FaLongArrowAltRight className='text-xl z-[2]' />
              </button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: easeOut }}
            viewport={{ once: true }}
            className='flex flex-col items-start justify-start gap-y-1 w-auto h-auto xs:order-1 lg:order-2'>
            <h1 className='xs:text-[17px] md:text-[19px] lg:text-[20px] xl:text-[20px] font-normal tracking-[0.1px] mb-[6px]'>Learn</h1>
            {['About', 'Culture'].map((item, idx) => {
              return (
                <li key={idx} className='xs:text-[14px] md:text-[15px] lg:text-[16px] xl:text-[16px] cursor-pointer font-normal tracking-[0.2px] text-[#cacaca] mt-[5px]' id='underLine-animation'>{item}</li>
              )
            })}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.3, ease: easeOut }}
            viewport={{ once: true }}
            className='flex flex-col items-start justify-start gap-y-1 w-auto h-auto xs:order-2 lg:order-3'>
            <h1 className='xs:text-[17px] md:text-[19px] lg:text-[20px] xl:text-[20px] font-normal tracking-[0.1px] mb-[6px]'>Explore</h1>
            {['Work', 'Services', 'Careers'].map((item, idx) => {
              return (
                <li key={idx} className='xs:text-[14px] md:text-[15px] lg:text-[16px] xl:text-[16px] cursor-pointer font-normal tracking-[0.2px] text-[#cacaca] mt-[5px]' id='underLine-animation'>{item}</li>
              )
            })}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.4, ease: easeOut }}
            viewport={{ once: true }}
            className='flex flex-col items-start justify-start gap-y-1 w-auto h-auto xs:order-3 lg:order-4'>
            <div className='xs:text-[17px] md:text-[19px] lg:text-[20px] xl:text-[20px] font-normal tracking-[0.1px] mb-[6px]'>Find us</div>
            {['Conavon Court', '12 Blackfriars St', 'Manchester M3', '5BQ'].map((item, idx) => {
              return (
                <h1 key={idx} className='xs:text-[14px] md:text-[15px] lg:text-[16px] xl:text-[16px] cursor-pointer font-normal tracking-[0.2px] text-[#cacaca] mt-[5px]' id='underLine-animation'>{item}</h1>
              )
            })}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0.8 }}
            transition={{ duration: 0.46, delay: 0.5, ease: easeOut }}
            viewport={{ once: true, }}
            className='flex xs:flex-row lg:flex-col xs:justify-between lg:items-start justify-start gap-y-5 xs:py-5 lg:py-0 xs:w-full lg:w-auto h-auto xs:order-4 lg:order-5'>
            <img className='w-20 h-auto' src='./pic/meta-white.webp'></img>
            <img className='w-20 h-auto' src='./pic/tid-footer-google-2024.webp'></img>
            <img className='w-20 h-auto' src='./pic/tid-footer-microsoft-2024.webp'></img>
          </motion.div>
        </div>
      </div>
      <div className='w-full h-auto xs:px-3 md:px-10 text-white bg-black'>
        <div className='grid xs:grid-cols-1 md:grid-cols-3 xs:gap-y-3 lg:gap-y-0 xs:py-5 md:py-5 lg:py-8 w-full h-auto border-t-2 border-gray-100'>
          <div className='flex items-center gap-x-1'>
            <NavLink to={'./'}>
              <p className='xs:text-[1.2em] md:text-[1.3em]'>
                this is digital
              </p>
            </NavLink>
            <div className='w-2 h-2 mt-2 rounded-full bg-[#00EB8F]'></div>
          </div>
          <div className='flex items-center md:justify-end md:col-span-2 xs:gap-y-2 gap-x-6 md:gap-y-0 text-wrap xs:text-[0.77em] sm:text-[0.85em]'>
            <p>
              © {currentYear} This is Digital - All rights reserved.
            </p>
            <p className='inline-block underline outline-offset-4'>
              Privacy Policy
            </p>
            <span>
              Design By Faisal
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer