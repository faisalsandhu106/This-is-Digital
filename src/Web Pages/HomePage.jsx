import React, { useRef } from "react";
import { easeOut, motion } from 'motion/react';
import { FaLongArrowAltRight } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SEO from "../Components/SEO";

const sliderContent = [
  {
    key: '1',
    img: <img className='xs:w-[20%] md:w-[11%] lg:w-[10%] xl:w-[6%] h-auto object-cover' src='./pic/go-shortys.webp' />,
    description: 'We are seeing improvement in efficiencies of power 120% - and that was with in 2 week!',
    title: 'Marketing Director',
    ovnerName: 'Harley Medical Group',
  },
  {
    key: '2',
    img: <img className='xs:w-[35%] md:w-[20%] lg:w-[17%] xl:w-[13%]' src='./pic/henri-lloyd.webp' />,
    description: 'This is Digital has brought a refreshing changed to our digital agency relationship.',
    title: 'E-Commerce Director',
    ovnerName: 'Footasylum',
  },
  {
    key: '3',
    img: <img className='xs:w-[28%] md:w-[15%] lg:w-[13%] xl:w-[11%]' src='./pic/brittany-logo.webp' />,
    description: 'The highly experienced team make our objective and turn them into real business result for the brand.',
    title: 'Head of Digital',
    ovnerName: 'Brittany Ferries',
  },
  {
    key: '4',
    img: <img className='xs:w-[25%] md:w-[15%] lg:w-[12%] xl:w-[10%]' src='./pic/ryman-logo.webp' />,
    description: 'All of their work has led to impressive result: for example our SEO visibility suffice to has increased our 150% in 5 month',
    title: ' Marketing & E-Commerce Director',
    ovnerName: 'Ryman',
  },
  {
    key: '5',
    img: <img className='xs:w-[14%] md:w-[8%] lg:w-[7%] xl:w-[4%]' src='./pic/LCFC-Big.webp' />,
    description: 'They we been transformational suffice to say I cannot recommend them highly enough!',
    title: 'Head of Retail',
    ovnerName: 'Leicester City Football Club',
  },
]

//* Motion Animation--------------------------------------*/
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


const HomePage = () => {

  let sliderRef = useRef(null);
  const play = () => {
    sliderRef.slickPlay();
  };
  const pause = () => {
    sliderRef.slickPause();
  };

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  return (
    <>
      <SEO title="Home | this is digital" desc="This is Home Page Our Website this is digital" />
      
      <section className='relative flex flex-col w-full h-auto overflow-hidden'>
        <div className='flex items-center flex-col w-full h-auto xs:pt-[60px] md:pt-[150px] xs:pb-[250px] md:pb-[200px]'>
          <div className='flex items-center justify-center flex-col'>
            <h1 className='xs:text-[52px] md:text-[52px] lg:md:text-[60px] text-center tracking-[0.2px] xs:leading-[63px] md:leading-[70px]'>
              Digital Performance <br /> Solutions
            </h1>
            <img className='w-[250px] h-[18px]' src="data:image/svg+xml;charset=utf-8;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjcxIDE5IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik0yNjguNzgzIDE4LjU5OUMxMjMuMjUzLTEuNTI5IDIuNDU5IDEzLjM2NyAxLjI2MiAxMy41MjFMLjA1MyA2LjA2MWMxLjIyLS4xNTUgMTIzLjE3Ni0xNS4yMjcgMjcwLjAyIDUuMDg5bC0xLjI5IDcuNDQ5eiIgZmlsbD0iIzAwRUI4RiIvPjwvc3ZnPg==" alt=""></img>
          </div>
          <div className='flex items-center justify-center gap-3 mt-10'>
            <p className='text-[22px] font-medium text-gray-950'>
              Find out more
            </p>
            <button id='button-animation' className='flex items-center justify-center w-20 h-9 text-[17px] rounded-full border-[1px] border-gray-500'>
              <FaLongArrowAltRight className='text-xl z-[2]' />
            </button>
          </div>
        </div>
        <div className='grid grid-cols-2 justify-between absolute z-[-1] top-0 left-0 w-full h-full'>
          <div className='flex xs:items-end xl:items-center justify-start xs:mb-[30px] xl:mb-0'>
            {
              <p className='text-3xl xs:ml-[15px] xl:ml-[40px] xs:w-[120px] md:w-[220px] xl:w-[290px] xs:h-[200] md:h-[280px] xl:h-[390px] bg-amber-400'>Loading</p>
              &&
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                className='xs:ml-[15px] xl:ml-[40px] xs:w-[120px] md:w-[220px] xl:w-[290px] xs:h-[200] md:h-[280px] xl:h-[390px] overflow-hidden'>
                <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-75.webp" alt="hero-img" />
              </motion.div>
            }
          </div>
          <div className='flex items-center justify-between flex-col pt-[20px] lg:pb-[30px]'>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2 }}
              className='xs:mr-[30px] xl:mr-[80px] xs:w-[170px] md:w-[200px] xl:w-[250px] xs:h-[120px] md:h-[150px] xl:h-[200px] overflow-hidden'>
              <img className='w-full h-full object-cover xs:hidden md:block' src="./pic/This-is-digital-LOW-RES-23.webp" alt="" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className='xs:ml[40px] md:ml-[100px] xl:ml-[180px] xs:w-[150px] md:w-[200px] xl:w-[240px] xs:h-[170px] md:h-[200px] xl:h-[220px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-81.webp" alt="" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className='flex items-center justify-center flex-col text-center w-full h-auto px-3 py-14 bg-black text-white'>
        <div className='flex sm:items-center justify-center w-[100%] gap-2 xs:text-[16px] md:text-[17px]'>
          <div className='w-3 h-3 rounded-full xs:mt-2 sm:mt-0 bg-[#00EB8F]'></div>
          <p>A Digital Performance Solutions Agency in Manchester</p>
        </div>
        <div className='mt-12 xs:text-[30px] md:text-[35px] lg:text-[40px] xs:leading-[40px] md:leading-[53px] xs:w-[100%] md:w-[90%] xl:w-[60%]'>
          <p>We combine network agency expertise, with a highly collaborative relationship. We’re a little different, This is Digital.</p>
        </div>
        <div className='flex items-center justify-center gap-4 mt-12'>
          <p className='text-[19px] font-semibold tracking-[0.2px]'>About us</p>
          <button id='button-animation' className='flex items-center justify-center w-20 h-9 text-[17px] rounded-full border-[1px] border-gray-500'>
            <FaLongArrowAltRight className='text-xl z-[2]' />
          </button>
        </div>
      </section>

      <section className='grid xs:grid-cols-1 md:grid-cols-2 xs:gap-14 md:gap-0 py-5 w-full h-auto overflow-hidden'>
        <motion.div
          initial={"hidden"}
          whileInView={"show"}
          variants={imageAnimation}
          viewport={{ once: true, }}
          className='flex flex-wrap xs:gap-4 xl:gap-6'>
          <div className=' flex flex-col gap-y-4'>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.7, delay: 0.1, ease: easeOut }}
              className='xs:w-[100px] lg:w-[150px] xl:w-[160px] xs:h-[280px] lg:h-[350px] xl:h-[450px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-69.webp" alt="" />
            </motion.div>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.6, delay: 0.2, ease: easeOut }}
              className='xs:w-[100px] lg:w-[150px] xl:w-[160px] xs:h-[130px] lg:h-[190px] xl:h-[200px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-82.webp" alt="" />
            </motion.div>
          </div>
          <div className=' flex flex-col gap-y-4'>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.6, delay: 0.3, ease: easeOut }}
              className='xs:w-[200px] lg:w-[270px] xl:w-[360px] xs:h-[180px] lg:h-[190px] xl:h-[200px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-10.webp" alt="" />
            </motion.div>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.7, delay: 0.45, ease: easeOut }}
              className='xs:w-[220px] lg:w-[280px] xl:w-[420px] xs:h-[260px] lg:h-[350px] xl:h-[450px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-2.webp" alt="" />
            </motion.div>
          </div>
        </motion.div>
        <div className='flex items-start justify-center flex-col xs:px-4 md:px-0 md:pr-6 lg:pr-10 xl:pl-8 xl:pr-20'>
          <div className='relative xs:text-[33px] md:text-[35px] lg:text-[45px] xl:text-[50px] tracking-[0.1px] xs:leading-[46px] md:leading-[45px] lg:leading-[57px] xl:leading-[60px]'>
            <h1>Your solution to <br /> digital performance.</h1>
            <div className='absolute top-[-1%] left-[-4%] flex items-center justify-center w-full h-full'>
              <img className='w-[40%] h-[11%]' src="data:image/svg+xml;charset=utf-8;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjcxIDE5IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik0yNjguNzgzIDE4LjU5OUMxMjMuMjUzLTEuNTI5IDIuNDU5IDEzLjM2NyAxLjI2MiAxMy41MjFMLjA1MyA2LjA2MWMxLjIyLS4xNTUgMTIzLjE3Ni0xNS4yMjcgMjcwLjAyIDUuMDg5bC0xLjI5IDcuNDQ5eiIgZmlsbD0iIzAwRUI4RiIvPjwvc3ZnPg==" alt=""></img>
            </div>
          </div>
          <div className='xs:py-4 md:py-5 md:pl-1 xs:text-[16.2px] md:text-[17.5px] font-normal md:text-gray-800 tracking-[0.1px] xs:leading-[25.5px] md:leading-[28px]'>
            <p>
              We want to take the pressure off for you. Simple. Our digital performance solutions cover a range of digital channels and services to help you in every aspect of digital marketing. From strategic digital consultancy to in-channel management, we have the skills and experience to make significant commercial improvements to our clients’ digital presence.
            </p>
          </div>
          <div className='flex items-center justify-center gap-4 xs:mt-6 md:mt-10'>
            <div className='md:mr-1 xs:w-14 xs:h-14 md:w-14 md:h-14 rounded-full overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/faisal-img.jpeg" alt="img" />
            </div>
            <p className='xs:text-[16px] md:text-[17px] lg:text-[17.5px] md:text-gray-900'>Learn more about</p>
            <button id='button-animation' className='flex items-center justify-center gap-2 w-40 h-9 rounded-full border-[1px] border-gray-500'>
              <p className='z-[2]'>Our Services</p>
              <FaLongArrowAltRight className='text-xl z-[2]' />
            </button>
          </div>
        </div>
      </section>

      <section className='flex flex-col w-full h-auto xs:py-14 md:py-20 px-4 overflow-hidden'>
        <div className='flex justify-center w-full xs:text-[25px] md:text-[37px] lg:text-[40px] xs:leading-[34px] md:leading-[52px] lg:leading-[53px] text-center'>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0 }}
            viewport={{ once: true, amount: 1 }}
            className='relative xs:w-[100%] md:w-[90%] lg:w-[75%] xl:w-[55%]'>Since 2018, we’ve partnered with some great brands.
            <div className='absolute top-[-3%] left-[0%] justify-center w-full h-full hidden'>
              <img className='w-[16%] h-[50%]' src="https://thisisdigital.co.uk/dist/images/circle-green.svg" alt=""></img>
            </div>
          </motion.h1>
        </div>
        <motion.div
          initial={{ opacity: 0, }}
          whileInView={{ opacity: 1, }}
          transition={{ duration: 0.8, delay: 0 }}
          viewport={{ amount: 0 }}
          className='grid xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 justify-items-center xs:gap-12 md:gap-24 xl:gap-28 xs:px-4 md:px-10 lg:px-24 xs:mt-16 lg:mt-24 w-full h-auto'>
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/acai.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/beauty-bay.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/cadogan-clinic.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/cernucci.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/distant-journeys-darker.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/ego.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/feather-and-black.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/go-shorty.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/henri-lloyd.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/midea.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/ofs-darker.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/optegra.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/royal-mint-larger.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/stannah.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/terrys.webp" alt="" />
          <img className='xs:w-28 xs:h-auto md:w-36 md:h-auto' src="./pic/yugo.webp" alt="" />
        </motion.div>
      </section>

      <section className='flex flex-col items-center pb-5 w-full h-auto'>
        <div className='grid xs:grid-cols-1 md:grid-cols-2 w-full h-auto'>
          <div className='flex items-center xs:justify-center lg:justify-end xs:pr-0 lg:pr-4 xl:pr-7 xs:py-10 md:py-10 h-auto text-white'>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, }}
              className='relative xs:w-[92%] xs:h-[300px] xl:w-[510px] xl:h-[390px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/Golf.webp" alt="" />
              <div className='absolute top-0 left-0 flex flex-col justify-between xs:px-4 lg:px-7 py-6 w-full h-full bg-[#0000005b]'>
                <div className='xs:text-[22px] lg:text-[25px] '>
                  <h1>americangolf</h1>
                </div>
                <div>
                  <div className='xs:text-[25px] lg:text-[31px] font-medium xs:leading-[35px] lg:leading-[42px] xs:mb-4 xl:mb-5'>
                    <p>
                      86% SEO Visibility Increase for Europe's Largest Golf Retailer
                    </p>
                  </div>
                  <div className='flex items-center gap-4 ml-1'>
                    <p className='xs:text-[16px] md:text-[17px] lg:text-[17.5px]'>View Case Study</p>
                    <button id='button-animation' className='flex items-center justify-center gap-2 w-20 h-9 rounded-full border-[1px] border-gray-300'>
                      <FaLongArrowAltRight className='text-xl z-[2]' />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          <div className='flex items-center xs:justify-center lg:justify-start xs:pr-0 lg:pr-4 xl:pl-7 md:py-10 h-auto text-white'>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, }}
              className='relative xs:w-[92%] xs:h-[300px] xl:w-[510px] xl:h-[390px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/work-thumbnail-03.webp" alt="" />
              <div className='absolute top-0 left-0 flex flex-col justify-between xs:px-4 lg:px-7 py-6 w-full h-full bg-[#0000005b]'>
                <div className='xs:text-[22px] lg:text-[25px]'>
                  <h1>Ryman</h1>
                </div>
                <div>
                  <div className='xs:text-[25px] lg:text-[31px] font-medium xs:leading-[35px] lg:leading-[42px] xs:mb-4 xl:mb-5'>
                    <p>
                      271% Visibility Increase for Stationery Brand
                    </p>
                  </div>
                  <div className='flex items-center gap-4 ml-1'>
                    <p className='xs:text-[16px] md:text-[17px] lg:text-[17.5px]'>View Case Study</p>
                    <button id='button-animation' className='flex items-center justify-center gap-2 w-20 h-9 rounded-full border-[1px] border-gray-300'>
                      <FaLongArrowAltRight className='text-xl z-[2]' />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className='flex items-center justify-center w-auto'>
          <div className='flex items-center justify-center xs:gap-2 md:gap-3 xs:mt-6 md:mt-8'>
            <figure className='mr-2 xs:w-12 xs:h-12 md:w-14 md:h-14 rounded-full overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/faisal-img.jpeg" alt="img" />
            </figure>
            <p className='xs:text-[16px] md:text-[18px] lg:text-[19px] font-normal md:text-gray-900'>See more of</p>
            <button id='button-animation' className='flex items-center justify-center gap-2 xs:w-32 md:w-36 h-9 rounded-full border-[1px] border-gray-500'>
              <p className='z-[2] xs:text-[15px] md:text-[17px]'>Our Work</p>
              <FaLongArrowAltRight className='text-xl z-[2]' />
            </button>
          </div>
        </div>
      </section>

      <section className='w-full h-auto py-10'>
        <div className="slider-container flex flex-col justify-center xs:py-10 md:py-10 lg:py-20 h-auto">
          <Slider ref={slider => (sliderRef = slider)} {...settings}>
            {
              sliderContent.map((item, idx, id) => {
                return (
                  <div key={idx} className='flex items-center justify-center text-center w-full h-auto'>
                    <div className='flex items-center justify-center flex-col w-full h-auto cursor-grab'>
                      <div className='flex items-center justify-center w-full h-auto'>
                        {item.img}
                      </div>
                      <div className='xs:w-[93%] xl:w-[65%] xs:text-[7vw] md:text-[5.2vw] lg:text-[4vw] xl:text-[3.2vw] font-medium leading-[1.2] text-gray-800 xs:pt-5 sm:pt-8 xs:pb-10 sm:pb-14 lg:pb-16 xl:pb-20 '>
                        {item.description}
                      </div>
                      <div className='flex items-center justify-center flex-col pb-5'>
                        <div className='flex items-center justify-center gap-3'>
                          <div className='w-3 h-3 rounded-full bg-[#00EB8F]'></div>
                          <p className='xs:text-[1.07em] sm:text-[1.2em] font-normal text-gray-800'>
                            {
                              item.title
                            }
                          </p>
                        </div>
                        <div className='xs:text-[0.95em] sm:text-[1em] font-normal mt-1 text-gray-500'>
                          <p>
                            {item.ovnerName}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })
            }
          </Slider>
          {/* <div style={{ textAlign: "center" }} className='flex items-center justify-center mt-16 gap-7 w-full'>
            <button className="button px-5 py-1 border-[0.5px] border-gray-500 rounded-md shadow-sm" onClick={play}>
              Play
            </button>
            <button className="button px-3 py-1 border-[0.5px] border-gray-500 rounded-md shadow-sm" onClick={pause}>
              Pause
            </button>
          </div> */}
        </div>
      </section>
    </>
  )
}

export default HomePage