import { easeOut, motion } from 'motion/react'
import { FaLongArrowAltRight } from "react-icons/fa";
import { MdOutlineAttachEmail } from "react-icons/md";
import { BsWhatsapp } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import React from 'react'
import SEO from '../Components/SEO';

//* Conatct Links
const contactWay = [
  {
    key: '1',
    icon: <MdOutlineAttachEmail />,
    title: 'Email',
    description: 'Give us a call – always happy to talk digital!',
    contact: 'faisalsandhu106@gmail.com',
    url: 'mailto:faisalsandhu106@gmail.com',
    delay: 0,
  },
  {
    key: '2',
    icon: <BsWhatsapp />,
    title: 'Whatsapp',
    description: 'Drop us a note – we’ll get back to you quickly!',
    contact: '+92 3046594966',
    url: 'tel:+92 304 6594966',
    delay: 0.3,
  },
  {
    key: '3',
    icon: <IoLocationOutline />,
    title: 'Location',
    description: 'Pakistan, Faisalabad, Khurrianwala, Hafiz Town',
    contact: 'My Location',
    url: 'https://maps.app.goo.gl/wU45LQ7MkXTcBszc8 ',
    delay: 0.6,
  },
]

const ContactPage = () => {
  return (
    <>
      <SEO title="Contact | this is digital" desc="This is Contact Page Our Website this is digital" />

      <section className='grid xs:grid-cols-1 lg:grid-cols-3 xs:gap-12 md:gap-0 w-full h-auto overflow-hidden py-14'>
        <div className='flex xs:gap-6 md:gap-3 lg:gap-5 w-auto xs:order-2 lg:order-1'>
          <div className='flex flex-col w-auto gap-5'>
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.2, ease: easeOut }}
              viewport={{ once: true, }}
              className='xs:w-[100px] md:w-[130px] lg:w-[100px] xl:w-[120px] xs:h-[280px] md:h-[270px] lg:h-[350px] xl:h-[450px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-129.webp" alt="" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.3, ease: easeOut }}
              viewport={{ once: true, }}
              className='xs:w-[100px] md:w-[130px] lg:w-[100px] xl:w-[120px] xs:h-[130px] md:h-[120px] lg:h-[190px] xl:h-[200px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-123.webp" alt="" />
            </motion.div>
          </div>
          <div className='flex flex-col gap-5'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.4, ease: easeOut }}
              viewport={{ once: true, }}
              className='xs:w-[200px] md:w-[200px] lg:w-[200px] xl:w-[260px] xs:h-[180px] md:h-[150px] lg:h-[190px] xl:h-[200px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-75 (1).webp" alt="" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: easeOut }}
              viewport={{ once: true, }}
              className='xs:w-[220px] md:w-[250px] lg:w-[210px] xl:w-[300px] xs:h-[260px] md:h-[290px] lg:h-[350px] xl:h-[450px] overflow-hidden'>
              <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-5 (1).webp" alt="" />
            </motion.div>
          </div>
        </div>
        <div className='flex items-start justify-start flex-col lg:col-span-2 xs:px-4 md:px-0 md:pr-20 xs:order-1 lg:order-2'>
          <div className='relative md:pl-10 xl:pl-20 font-normal font-serif xs:text-[30px] md:text-[35px] lg:text-[35px] xl:text-[50px]'>
            <h1>Don’t be a stranger</h1>
            <div className='absolute top-[36%] left-[62.5%] flex items-center justify-start w-full h-full'>
              <img className='w-[38%] h-[14%]' src="data:image/svg+xml;charset=utf-8;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjcxIDE5IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik0yNjguNzgzIDE4LjU5OUMxMjMuMjUzLTEuNTI5IDIuNDU5IDEzLjM2NyAxLjI2MiAxMy41MjFMLjA1MyA2LjA2MWMxLjIyLS4xNTUgMTIzLjE3Ni0xNS4yMjcgMjcwLjAyIDUuMDg5bC0xLjI5IDcuNDQ5eiIgZmlsbD0iIzAwRUI4RiIvPjwvc3ZnPg==" alt=""></img>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0, ease: easeOut }}
            viewport={{ once: true, }}
            className='flex flex-col w-full h-auto md:pl-10 xl:pl-24 py-10'>
            <form action="https://formspree.io/f/xpwqvdya" method="POST" className='flex flex-col gap-y-5 w-full'>
              <div className='flex xs:flex-col md:flex-row xs:items-start md:items-center justify-start w-full h-auto border-b-[2px] border-gray-300'>
                <label htmlFor="" className='md:w-[40%] xl:w-[35%] text-nowrap font-normal xs:text-base md:text-lg tracking-[-0.2px] text-gray-700'>
                  Name & Surname <span className='text-[#00EB8F]'>*</span>
                </label>
                <input type="text"
                  placeholder='Who are you?'
                  autoComplete='off'
                  name='Name'
                  id='Name'
                  required
                  className='xs:py-4 xs:pb-3 md:py-6 w-full xs:text-base md:text-lg font-normal text-gray-900 focus:outline-none'
                />
              </div>
              <div className='flex xs:flex-col md:flex-row xs:items-start md:items-center justify-start w-full h-auto border-b-[2px] border-gray-300'>
                <label htmlFor="" className='md:w-[40%] xl:w-[35%] text-nowrap font-normal xs:text-base md:text-lg tracking-[-0.2px] text-gray-700'>
                  Email Address <span className='text-[#00EB8F]'>*</span>
                </label>
                <input type="email"
                  placeholder='Where we can talk to you'
                  autoComplete='off'
                  name='Email Address'
                  id='Email Address'
                  required
                  className='xs:py-4 xs:pb-3 md:py-6 w-full xs:text-base md:text-lg font-normal text-gray-900 focus:outline-none'
                />
              </div>
              <div className='flex xs:flex-col md:flex-row xs:items-start md:items-center justify-start w-full h-auto border-b-[2px] border-gray-300'>
                <label htmlFor="" className='md:w-[40%] xl:w-[35%] text-nowrap font-normal xs:text-base md:text-lg tracking-[-0.2px] text-gray-700'>
                  Phone Number <span className='text-[#00EB8F]'>*</span>
                </label>
                <input type="number"
                  placeholder='Where we can reach you'
                  autoComplete='off'
                  name='Phone Number'
                  id='Phone Number'
                  className='xs:py-4 xs:pb-3 md:py-6 w-full xs:text-base md:text-lg font-normal text-gray-900 focus:outline-none'
                />
              </div>
              <div className='flex xs:flex-col md:flex-row xs:items-start justify-start w-full h-auto border-b-[2px] border-gray-300'>
                <label htmlFor="" className='md:w-[40%] xl:w-[35%] xs:py-0 md:py-6 text-nowrap font-normal xs:text-base md:text-lg tracking-[-0.2px] text-gray-700'>
                  Your message <span className='text-[#00EB8F]'>*</span>
                </label>
                <textarea type="text"
                  placeholder='Type your message here'
                  autoComplete='off'
                  name='Message'
                  id='Message'
                  required
                  className='xs:py-3 xs:pb-3 md:py-6 w-full xs:min-h-[100px] md:min-h-[150px] max-h-[300px] xs:text-base md:text-lg font-normal text-gray-900 focus:outline-none overflow-hidden'
                />
              </div>
              <div className='flex xs:flex-col md:xs:flex-row xs:items-start md:items-center justify-between md:py-5 xs:gap-y-4 md:gap-y-0'>
                <p className='text-base'>
                  By sending this form you accept our <a className='inline-block underline underline-offset-2 '>Privacy Policy</a>
                </p>
                <div className='flex items-center justify-between gap-3 animate-pulse'>
                  <p className='text-nowrap xs:text-lg md:text-xl font-medium text-gray-800'>Send Message</p>
                  <button id='button-animation' type='submit' className='flex items-center justify-center w-[78px] h-[33px] rounded-full border-[1px] border-gray-500'>
                    <FaLongArrowAltRight className=' text-xl z-[2] text-gray-800' />
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <section className='flex flex-col w-full h-auto xs:px-4 md:px-12 lg:px-16 xl:px-28 py-1 pb-16'>
        <div className='flex flex-col xs:items-center md:items-start w-full xs:py-10 lg:py-16'>
          <h1 className='xs:text-[1.55em] md:text-[1.7em] lg:text-[1.9em] xl:text-[1.88em] font-medium leading-[1.4] text-gray-800'>
            Want to talk to us direct?
          </h1>
          <p className='xs:text-[1.4em] md:text-[1.6em] lg:text-[1.8em] xl:text-[1.6em] mt-[1px] font-normal text-[#8C8C8C]'>
            No Problem!
          </p>
        </div>
        <div className='grid xs:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 w-full h-auto xs:gap-x-5 md:gap-x-14 lg:gap-x-20 xs:gap-y-12 md:gap-y-20 xs:py-5 md:py-10'>
          {
            contactWay.map((item) => {
              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: item.delay }}
                  viewport={{ once: true, }}
                  key={item.key} className='flex flex-col xs:gap-y-3 lg:gap-y-4 xl:gap-y-5'>
                  <div className='flex items-center justify-center text-xl w-[45px] h-[45px] text-[#252525] hover:shadow-lg rounded-full border-[1px] border-gray-500'>
                    {item.icon}
                  </div>
                  <div className='text-xl font-medium text-gray-900'>
                    {item.title}
                  </div>
                  <div className='md:w-[90%] xs:text-text-[1em] md:text-[1.08em] lg:text-[1.05em] xs:pr-5 sm:pr-0 leading-[1.6] text-gray-800'>
                    {item.description}
                  </div>
                  <a href={item.url} target='_' className='flex items-center justify-start gap-x-3 mt-2'>
                    <p className='text- z-[2]'>
                      {item.contact}
                    </p>
                    <div>
                      <button id='button-animation' type='submit' className='animate-pulse flex items-center justify-center w-[65px] h-[30px] rounded-full border-[1px] border-gray-500'>
                        <FaLongArrowAltRight className='text-xl z-[2] text-gray-800' />
                      </button>
                    </div>
                  </a>

                </motion.div>
              )
            })
          }
        </div>
      </section>
    </>
  )
}

export default ContactPage