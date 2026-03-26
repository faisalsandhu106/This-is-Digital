import React, { useRef } from "react";
import { easeOut, motion } from 'motion/react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SEO from '../Components/SEO';

const cultureCards = [
  {
    key: '1',
    title: 'Consultancy',
    description: 'We’re a consultancy at heart. Helping our clients maximise their digital media performance through sound, impartial, honest advice. Delivered by a senior team with decades of in-channel and strategic experience. Our clients tell us we make a difference to their business at a commercial and operational level – we deliver results, with a real passion.',
  },
  {
    key: '2',
    title: 'Channel Management',
    description: 'As well as taking a consultative approach, we deliver full performance focussed management across all channels. Work with a team that has extensive experience in driving results through digital media. We deliver a variety of services, all underpinned by a robust approach to Data and Analytics from the outset, with an emphasis on Conversion Rate Optimisation and Usability.',
  },
  {
    key: '1',
    title: 'Training',
    description: 'When it comes to training, our senior team have vast experience in training and developing their own teams on an on-going basis previously, at some of the UK’s largest agencies. We have handpicked the best trainers around, as we believe that helping to grow and educate our clients in-house teams knowledge can only benefit all parties.',
  },
  {
    key: '1',
    title: 'Agency Audits',
    description: 'The senior team have spent decades working in the UK’s best digital agencies. We utilise that experience, reviewing the brief you’ve developed with the agency, then going on to audit their performance, the delivery, commercials and communication that make up the campaign. You’ll receive a full appraisal, a review, and then guidance on how to gain more value from the relationship.',
  },
  {
    key: '1',
    title: 'In-Housing',
    description: 'We strongly believe that by upskilling our clients we are not only helping them and their teams grow their own understanding of an ever evolving digital landscape, but by doing this it also helps all our on-going activity progress at a much faster rate as all stakeholders gain a greater understanding of not only what we are doing from a digital perspective, but why we are doing it and how we are doing it.',
  },
]

const cultureSlider = [
  {
    key: '1',
    img: <img className='w-[100%] h-auto object-cover xs:mt-[25%] lg:mt-[15%]' src='./pic/This-is-digital-LOW-RES-211.webp' />,
  },
  {
    key: '2',
    img: <img className='xs:w-[80%] lg:w-[65%] h-auto xs:ml-[10%] lg:ml-[20%] object-cover' src='./pic/This-is-digital-LOW-RES-7.webp' />,
  },
  {
    key: '3',
    img: <img className='w-[100%] h-auto object-cover xs:mt-[25%] lg:mt-[15%]' src='./pic/This-is-digital-LOW-RES-212 (1).webp' />,
  },
  {
    key: '4',
    img: <img className='xs:w-[80%] lg:w-[65%] h-auto xs:ml-[10%] lg:ml-[20%] object-cover' src='./pic/This-is-digital-LOW-RES-138.webp' />,
  },
  {
    key: '5',
    img: <img className='w-[100%] h-auto object-cover xs:mt-[25%] lg:mt-[15%]' src='./pic/This-is-digital-LOW-RES-98.webp' />,
  },
  {
    key: '6',
    img: <img className='xs:w-[80%] lg:w-[65%] h-auto xs:ml-[10%] lg:ml-[20%] object-cover' src='./pic/This-is-digital-LOW-RES-181.webp' />,
  },
  {
    key: '7',
    img: <img className='w-[100%] h-auto object-cover xs:mt-[25%] lg:mt-[15%]' src='./pic/This-is-digital-LOW-RES-5.webp' />,
  },
  {
    key: '8',
    img: <img className='xs:w-[80%] lg:w-[65%] h-auto xs:ml-[10%] lg:ml-[20%] object-cover' src='./pic/This-is-digital-LOW-RES-32.webp' />,
  },
  {
    key: '9',
    img: <img className='w-[100%] h-auto object-cover xs:mt-[25%] lg:mt-[15%]' src='./pic/This-is-digital-LOW-RES-178.webp' />,
  },
  {
    key: '10',
    img: <img className='xs:w-[80%] lg:w-[65%] h-auto xs:ml-[10%] lg:ml-[20%] object-cover' src='./pic/This-is-digital-LOW-RES-10 (1).webp' />,
  },
]

const ourValues = [
  {
    key: '1',
    num: '01',
    title: 'We’re A Team',
    para: 'We trust, support and listen to our team-mates, partners and clients - we learn and improve together. You are brilliant, but you can’t do it all on your own.',
  },
  {
    key: '2',
    num: '02',
    title: 'We Grow',
    para: 'Personally or professionally, learning never stops - when you think you’ve cracked it, dare to go further. To us, a congratulatory pat on the back is a push towards achieving the next goal.',
  },
  {
    key: '3',
    num: '03',
    title: 'We Adapt',
    para: 'We are resilient and obsessed with innovation. We embrace change in a fast-paced industry and always strive to lead the way.',
  },
  {
    key: '4',
    num: '04',
    title: 'We Are Experts',
    para: 'We pride ourselves on earning trust. Our standards are high, we communicate our knowledge with clarity, and we have an opinion.',
  },
  {
    key: '5',
    num: '05',
    title: 'We Are Lovely People!',
    para: 'Because work and life are so much better when you’re surrounded by positivity. Be kind. Be respectful. Be happy. Be successful.',
  },
]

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

const CulturePage = () => {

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
    slidesToShow: 2.3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  return (
    <>
      <SEO title="Culture | this is digital" desc="This is Culture Page Our Website this is digital" />

      <section className='grid xs:grid-cols-1 md:grid-cols-2 xs:gap-14 md:gap-0 w-full h-auto xs:pt-10 md:pt-16 lg:pt-20 xl:pt-14 xs:pb-10 md:pb-14 lg:pb-20 xl:pb-24'>
        <div className='flex xs:items-start md:items-center justify-center flex-col xs:px-4 md:px-0 '>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.4 }}
            viewport={{ once: true, }}
            className='relative'>
            <div className='flex items-center gap-2 mb-3'>
              <div className='w-3 h-3 rounded-full bg-[#00EB8F]'></div>
              <p className='xs:text-[16px] md:text-[20px] font-normal'>How we work</p>
            </div>
            <div className='xs:text-[35px] md:text-[45px] lg:text-[55px] xl:text-[65px] font-medium tracking-[0.1px] leading-[1.3] text-gray-900'>
              <h1 className='text-nowrap'>Our Culture</h1>
            </div>
            <div className='absolute top-[46%] left-[40%] flex items-center justify-start w-full h-full'>
              <img className='w-[58%] h-[11%]' src="data:image/svg+xml;charset=utf-8;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjcxIDE5IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik0yNjguNzgzIDE4LjU5OUMxMjMuMjUzLTEuNTI5IDIuNDU5IDEzLjM2NyAxLjI2MiAxMy41MjFMLjA1MyA2LjA2MWMxLjIyLS4xNTUgMTIzLjE3Ni0xNS4yMjcgMjcwLjAyIDUuMDg5bC0xLjI5IDcuNDQ5eiIgZmlsbD0iIzAwRUI4RiIvPjwvc3ZnPg==" alt=""></img>
            </div>
          </motion.div>
        </div>
        <div className='flex items-end justify-end flex-wrap gap-3 w-auto'>
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.54, delay: 0.2, ease: easeOut }}
            viewport={{ once: true, }}
            className='w-[65%] h-[55%] overflow-hidden'>
            <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-175.webp" alt="" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.56, delay: 0.3, ease: easeOut }}
            viewport={{ once: true, }}
            className='w-[24%] h-[75%] overflow-hidden'>
            <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-26.webp" alt="" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.58, delay: 0.4, ease: easeOut }}
            viewport={{ once: true, }}
            className='w-[58%] h-[40%] overflow-hidden'>
            <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-45.webp" alt="" />
          </motion.div>
        </div>
      </section>

      <section className='grid xs:grid-cols-1 md:grid-cols-3 lg:grid-cols-2 xs:gap-5 md:gap-0 w-full h-auto overflow-hidden py-14'>
        <div className='flex xs:gap-6 md:gap-3 lg:gap-6  w-auto xs:order-2 md:order-1'>
          <div className='flex flex-col w-auto gap-5'>
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.1, ease: easeOut }}
              viewport={{ once: true, }}
              className='xs:w-[100px] md:w-[70px] lg:w-[150px] xl:w-[160px] xs:h-[280px] md:h-[220px] lg:h-[350px] xl:h-[450px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-58.webp" alt="" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.2, ease: easeOut }}
              viewport={{ once: true, }}
              className='xs:w-[100px] md:w-[70px] lg:w-[150px] xl:w-[160px] xs:h-[130px] md:h-[100px] lg:h-[190px] xl:h-[200px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-136 (1).webp" alt="" />
            </motion.div>
          </div>
          <div className='flex flex-col gap-5'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.3, ease: easeOut }}
              viewport={{ once: true, }}
              className='xs:w-[200px] md:w-[150px] lg:w-[270px] xl:w-[360px] xs:h-[180px] md:h-[120px] lg:h-[190px] xl:h-[200px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-12.webp" alt="" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: easeOut }}
              viewport={{ once: true, }}
              className='xs:w-[220px] md:w-[160px] lg:w-[280px] xl:w-[420px] xs:h-[260px] md:h-[220px] lg:h-[350px] xl:h-[450px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-173.webp" alt="" />
            </motion.div>
          </div>
        </div>
        <div className='flex items-start xs:justify-start md:justify-center flex-col md:col-span-2 lg:col-span-1 xs:px-4 md:px-2 lg:px-0 md:pr-8 lg:pr-10 xl:pr-20 xs:order-1 md:order-2'>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: easeOut }}
            viewport={{ once: true, }}
            className='relative xs:text-[30px] md:text-[35px] lg:text-[40px] xl:text-[45px] tracking-[0.1px] leading-[1.27]'>
            <h1>Our approach is <br /> completely unique</h1>
            <div className='absolute top-[49%] left-[64%] flex items-center justify-start w-full h-full'>
              <img className='w-[36%] h-[8%]' src="data:image/svg+xml;charset=utf-8;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjcxIDE5IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik0yNjguNzgzIDE4LjU5OUMxMjMuMjUzLTEuNTI5IDIuNDU5IDEzLjM2NyAxLjI2MiAxMy41MjFMLjA1MyA2LjA2MWMxLjIyLS4xNTUgMTIzLjE3Ni0xNS4yMjcgMjcwLjAyIDUuMDg5bC0xLjI5IDcuNDQ5eiIgZmlsbD0iIzAwRUI4RiIvPjwvc3ZnPg==" alt=""></img>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.5, ease: easeOut }}
            viewport={{ once: true, }}
            className='py-6 xs:text-[16.2px] md:text-[17.5px] font-normal md:text-gray-800 tracking-[0.1px] leading-[1.65]'>
            <p>
              Our approach to digital marketing is a little different. This means the way we work is a little different too. If you’re looking for an agency to deliver channel management, such as SEO or PPC campaigns, we can do that. Very successfully. But we deliver a lot more value than that for our clients. Our digital solutions are designed to meet commercial and business needs – both in what value the digital channels deliver, but also in HOW they are delivered.
            </p>
          </motion.div>
        </div>
      </section>

      <section className='grid xs:grid-cols-1 md:grid-cols-2 xs:gap-5 md:gap-0 w-full h-auto py-5'>
        <div className='flex items-start xs:justify-start md:justify-center flex-col xs:px-4 md:px-0 md:pl-6 lg:pl-10 xl:pl-20'>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true, amount: 0 }}
            className='relative xs:text-[28px] md:text-[32px] lg:text-[38px] xl:text-[42px] leading-[1.22]'>
            <h1>We have different <br /> ways of working</h1>
            <div className='absolute top-[-25%] left-[49%] flex items-center justify-start w-full h-full'>
              <img className='w-[57%] h-[65%]' src="https://thisisdigital.co.uk/dist/images/circle-green.svg" alt=""></img>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.5 }}
            viewport={{ once: true, amount: 0 }}
            className='py-6 xs:text-[16.2px] md:text-[17.5px] font-normal md:text-gray-800 tracking-[0.1px] leading-[1.65]'>
            <p>
              All of these are fully flexible – we’re extremely agile so we can move between these solutions on a month to month basis. We’re at our best when we can add value to all levels of your business – training channel managers to improve performance or providing them with support in the day-to-day management of campaigns, as well working with C-suite delegates to improve the level of digital integration and understanding in the business.
            </p>
          </motion.div>
        </div>
        <div className='w-full h-auto p-[0.8] overflow-hidden'>
          <motion.div
            initial={"hidden"}
            whileInView={"show"}
            variants={imageAnimation}
            viewport={{ once: true, }}
            className='flex items-end justify-end flex-wrap gap-4 w-auto h-auto'>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.54, delay: 0.2, ease: easeOut }}
              className='w-[65%] h-[47%] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-171.webp" alt="" />
            </motion.div>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.56, delay: 0.3, ease: easeOut }}
              className='w-[20%] h-[55%] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-100.webp" alt="" />
            </motion.div>
            <motion.div
              variants={imageAnimation}
              transition={{ duration: 0.58, delay: 0.45, ease: easeOut }}
              className='w-[60%] h-[30%] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-144.webp" alt="" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className='grid grid-cols-1 gap-14 w-full h-auto overflow-hidden py-14'>
        {
          cultureCards.map((item) => {
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, }}
                viewport={{ once: true, }}
                key={item.key} className='grid grid-cols-1 lg:grid-cols-3 2xl:grid-cols-4 xs:px-5 md:px-10 lg:px-0'>
                <div className='flex xs:items-start lg:items-center xl:items-start flex-col gap-3 mb-4 lg:px-10 xl:px-24'>
                  <div className='flex xs:items-start lg:items-center xl:items-start flex-col gap-2'>
                    <div className='w-3 h-3 ml-1 rounded-full bg-[#00EB8F]'></div>
                    <h1 className='xs:text-[23px] md:text-[25px] lg:text-[28px] xl:text-[28px] tracking-[0.1px] font-medium text-nowrap md:text-gray-800'> {item.title} </h1>
                  </div>
                </div>
                <div className='col-span-2 2xl:col-span-3'>
                  <p className='xs:text-[16.2px] md:text-[17.5px] font-normal md:text-gray-800 tracking-[0.1px] leading-[1.65] md:pr-8 lg:pr-10 xl:pr-24 2xl:pr-28 '>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })
        }
      </section>

      <section className='w-full h-auto py-16'>
        <div className='w-full h-auto'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, }}
            viewport={{ once: true, }}
            className='relative xs:px-5 md:px-10 lg:px-14 xl:px-20 xs:pt-0 xl:pt-14 font-serif leading-[1.3]'>
            <div className='xs:text-[23px] md:text-[27px] lg:text-[32px] xl:text-[37px] font-normal tracking-[0.1px] leading-[1.3] text-gray-900'>
              <h1 className='text-nowrap'>
                Our Home
              </h1>
            </div>
            <div className='flex items-center '>
              <p className='xs:text-[20px] md:text-[22px] lg:text-[28px] xl:text-[27px] font-normal text-gray-600'>
                Take a look around.
              </p>
            </div>
            <div className='absolute top-[1%] left-[0%] flex items-center justify-start w-full h-full xs:px-5 md:px-10 lg:px-14 xl:px-20 xs:pt-0 xl:pt-14'>
              <img className='w-[19%] h-[12%]' src="data:image/svg+xml;charset=utf-8;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjcxIDE5IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik0yNjguNzgzIDE4LjU5OUMxMjMuMjUzLTEuNTI5IDIuNDU5IDEzLjM2NyAxLjI2MiAxMy41MjFMLjA1MyA2LjA2MWMxLjIyLS4xNTUgMTIzLjE3Ni0xNS4yMjcgMjcwLjAyIDUuMDg5bC0xLjI5IDcuNDQ5eiIgZmlsbD0iIzAwRUI4RiIvPjwvc3ZnPg==" alt=""></img>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, }}
            viewport={{ once: true, }}
            className="slider-container flex flex-col justify-center h-auto">
            <Slider ref={slider => (sliderRef = slider)} {...settings}>
              {
                cultureSlider.map((slider, idx) => {
                  return (
                    <div key={idx} className='flex xs:py-16 md:py-20 lg:py-28 w-full cursor-grab'>
                      <div className='flex items-center justify-center w-full h-auto '>
                        <div className='flex items-center justify-center w-full overflow-hidden'>
                          <div className=''>
                            {slider.img}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })
              }
            </Slider>
          </motion.div>
        </div>
      </section>

      <section className=' w-full h-auto xs:py-4 md:py-10 lg:py-14'>
        <div className='w-full h-auto xs:px-4 md:px-12 lg:px-16 xl:px-24'>
          <div className='flex flex-col xs:items-center md:items-start w-full py-10 leading-[1.3]'>
            <div className='xs:text-[27px] md:text-[26px] lg:text-[30px] xl:text-[30px] font-normal tracking-[0.1px] leading-[1.3] text-gray-900'>
              <h1>
                Our core values
              </h1>
            </div>
            <div className='xs:text-[23px] md:text-[22px] lg:text-[25px] xl:text-[26px] font-normal text-[#8C8C8C]'>
              <p>
                What makes us, us.
              </p>
            </div>
          </div>
          <div className='grid xs:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-14 xs:gap-y-16 md:gap-y-20 py-10 w-full h-auto '>
            {
              ourValues.map((item) => {
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, }}
                    viewport={{ once: true, amount: 0.3 }}
                    key={item.key} className='flex flex-col xs:items-center md:items-start xs:gap-3 md:gap-3 font-serif'>
                    <div>
                      <p className='xs:text-3xl lg:text-4xl text-[#2FEFA4]'>{item.num}</p>
                    </div>
                    <div>
                      <h1 className='text-[1.7em] text-gray-900 font-normal'>{item.title}</h1>
                    </div>
                    <div>
                      <p className='text-[1.09em] tracking-[0.1px] leading-[1.42] text-gray-700 xs:text-center md:text-start'>{item.para}</p>
                    </div>
                  </motion.div>
                )
              })
            }
          </div>
        </div>
      </section>
    </>
  )
}

export default CulturePage