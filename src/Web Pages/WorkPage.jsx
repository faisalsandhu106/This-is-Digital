import React from 'react'
import { easeOut, motion } from 'motion/react';
import { FaLongArrowAltRight } from "react-icons/fa";
import SEO from '../Components/SEO';

//* activityCart Arry
const activityCart = [
  {
    key: '1',
    title: <img className='w-10' src='./pic/LCFC-Big.webp' />,
    description: 'Football 117% Increase in Organic Sales for Premier League Club',
    img: <img src='./pic/football.webp' />,
  },
  {
    key: '2',
    title: 'The Fargrance Shop',
    description: 'Fragrance 202% Increase in Share of Voice for Fragrance Brand',
    img: <img src='./pic/fragrance.webp' />,
  },
  {
    key: '3',
    title: 'americangolf',
    description: '86% SEO Visibility Increase for Europe Largest Golf Retailer',
    img: <img src='./pic/Golf.webp' />,
  },
  {
    key: '4',
    title: 'Ryman',
    description: '271% Visibility Increase for Stationery Brand',
    img: <img src='./pic/work-thumbnail-03.webp' />,
  },
];

//* Motion Animation
const imageAnimation = {
  hidden: {
    opacity: 0,
    x: 40,
  },
  show: {
    opacity: 1,
    x: 0
  },
};

const WorkPage = () => {
  return (
    <>
      <SEO title="Work | this is digital" desc="This is Work Page Our Website this is digital" />

      <section className='grid xs:grid-cols-1 md:grid-cols-2 xs:gap-5 md:gap-0 w-full h-auto xs:pt-10 md:pt-16 lg:pt-20 xl:pt-14 xs:pb-10 md:pb-14 lg:pb-20 xl:pb-24'>
        <div className='flex xs:items-start md:items-center justify-start flex-col xs:px-4 md:px-0 '>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            viewport={{ once: true, }}
            className='relative'>
            <div className='flex items-center gap-2 mb-4'>
              <div className='w-3 h-3 rounded-full bg-[#00EB8F]'></div>
              <p className='xs:text-[16px] md:text-[19px] font-normal'>
                Our Work
              </p>
            </div>
            <div className='xs:text-[35px] md:text-[35px] lg:text-[45px] xl:text-[55px] font-medium tracking-[0.1px] leading-[1.3] text-gray-900'>
              <h1 className='text-nowrap'>
                The results we’ve <br /> achieved
              </h1>
            </div>
            <div className='absolute xs:top-[14%] xl:top-[10%] left-[25%] flex items-center justify-start w-full h-full'>
              <img className='w-[35%] h-[8%]' src="data:image/svg+xml;charset=utf-8;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjcxIDE5IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik0yNjguNzgzIDE4LjU5OUMxMjMuMjUzLTEuNTI5IDIuNDU5IDEzLjM2NyAxLjI2MiAxMy41MjFMLjA1MyA2LjA2MWMxLjIyLS4xNTUgMTIzLjE3Ni0xNS4yMjcgMjcwLjAyIDUuMDg5bC0xLjI5IDcuNDQ5eiIgZmlsbD0iIzAwRUI4RiIvPjwvc3ZnPg==" alt=""></img>
            </div>
          </motion.div>
        </div>
        <motion.div
          initial={"hidden"}
          animate={"show"}
          variants={imageAnimation}
          viewport={{ once: true, }}
          className='flex items-end justify-end flex-wrap gap-3 w-auto h-auto overflow-hidden'>
          <motion.div
            variants={imageAnimation}
            transition={{ duration: 0.54, delay: 0.2, ease: easeOut }}
            className='w-[70%] h-[55%] overflow-hidden'>
            <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-40.webp" alt="" />
          </motion.div>
          <motion.div
            variants={imageAnimation}
            transition={{ duration: 0.56, delay: 0.3, ease: easeOut }}
            className='w-[25%] h-[70%] overflow-hidden'>
            <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-64.webp" alt="" />
          </motion.div>
          <motion.div
            variants={imageAnimation}
            transition={{ duration: 0.58, delay: 0.4, ease: easeOut }}
            className='w-[60%] h-[50%] overflow-hidden'>
            <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-21.webp" alt="" />
          </motion.div>
        </motion.div>
      </section>

      <section className='flex flex-wrap items-center justify-center xs:gap-5 md:gap-8 lg:gap-10 xl:gap-14 w-full h-auto xs:py-10 md:py-14 xl:py-20'>
        {activityCart.map((item) => {
          return (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, }}
              className='relative xs:w-[88%] md:w-[40%] xl:w-[38%]'>
              <div className='w-full h-full object-cover'>
                {item.img}
              </div>
              <div className='absolute top-0 left-0 flex flex-col justify-between xs:px-4 lg:px-5 xs:py-4 lg:py-6 w-full h-full text-white bg-[#00000057]'>
                <div className='xs:text-[16px] lg:text-[18px]'>
                  <h1>{item.title}</h1>
                </div>
                <div>
                  <div className='xs:text-[18px] lg:text-[20px] xl:text-[25px] font-medium font-serif leading-[1.5] xl:mb-5'>
                    <p>{item.description}</p>
                  </div>
                  <div className='flex items-center gap-4 ml-1 mt-2'>
                    <p className='xs:text-[15px] lg:text-[16px]'>
                      View Case Study
                    </p>
                    <button id='button-animation' className='flex items-center justify-center gap-2 w-16 h-8 rounded-full border-[1px] border-gray-300'>
                      <FaLongArrowAltRight className='text-xl z-[2]' />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </section>
    </>
  )
}

export default WorkPage