import React from 'react'
import { easeOut, motion } from 'motion/react'
import { FaLongArrowAltRight } from "react-icons/fa";
import SEO from '../Components/SEO';

const ourValues = [
    {
        key: '1',
        num: '01',
        title: 'Flexible Working',
        para: 'Want flexible working hours and the option to work from the office or home? That comes as standard',
    },
    {
        key: '2',
        num: '02',
        title: 'Private Healthcare',
        para: 'Private healthcare that gives you free Starbucks and cinema tickets',
    },
    {
        key: '3',
        num: '03',
        title: 'Yoga & Running',
        para: 'Yoga & Running club as part of your working day',
    },
    {
        key: '4',
        num: '04',
        title: '25 days holiday',
        para: '25 days holiday with the festive period off… without using any holidays',
    },
    {
        key: '5',
        num: '05',
        title: 'Birthday Off!',
        para: 'Take the day off on your birthday on us, without using any holidays',
    },
    {
        key: '6',
        num: '06',
        title: 'Volunteering',
        para: 'Volunteering day with a charity of your choice',
    },
    {
        key: '7',
        num: '07',
        title: 'Continuous Training',
        para: 'Training and inspiration sessions every week to keep the mind alive!',
    },
    {
        key: '8',
        num: '08',
        title: 'Fooooooooood',
        para: 'Deliveroo team lunches that involve copious amounts of food being consumed!',
    },
    {
        key: '9',
        num: '09',
        title: 'Team Events',
        para: 'Enjoy regular team socials and events. And… the office dartboard',
    },
]

const CareersPage = () => {
    return (
        <>
            <SEO title="Career | this is digital" desc="This is Career Page Our Website this is digital" />

            <section className='grid xs:grid-cols-1 md:grid-cols-2 xs:gap-14 md:gap-0 w-full h-auto xs:pt-10 md:pt-16 lg:pt-20 xl:pt-14 xs:pb-10 md:pb-14 lg:pb-20 xl:pb-24'>
                <div className='flex xs:items-start md:items-center justify-center flex-col xs:px-4 md:px-0'>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.4 }}
                        viewport={{ once: true, }}
                        className='relative'>
                        <div className='flex items-center gap-2 mb-3'>
                            <div className='w-3 h-3 rounded-full bg-[#00EB8F]'></div>
                            <p className='xs:text-[16px] md:text-[20px] font-normal'>Careers</p>
                        </div>
                        <div className='xs:text-[35px] md:text-[45px] lg:text-[55px] xl:text-[65px] font-medium tracking-[0.1px] leading-[1.3] text-gray-900'>
                            <h1 className='text-nowrap'>Join our Team</h1>
                        </div>
                        <div className='absolute top-[46%] left-[40%] flex items-center justify-start w-full h-full'>
                            <img className='w-[58%] h-[11%]' src="data:image/svg+xml;charset=utf-8;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjcxIDE5IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik0yNjguNzgzIDE4LjU5OUMxMjMuMjUzLTEuNTI5IDIuNDU5IDEzLjM2NyAxLjI2MiAxMy41MjFMLjA1MyA2LjA2MWMxLjIyLS4xNTUgMTIzLjE3Ni0xNS4yMjcgMjcwLjAyIDUuMDg5bC0xLjI5IDcuNDQ5eiIgZmlsbD0iIzAwRUI4RiIvPjwvc3ZnPg==" alt=""></img>
                        </div>
                    </motion.div>
                </div>
                <div className='flex flex-col justify-end items-end gap-4 p-1 w-auto h-auto overflow-hidden'>
                    <div className='flex flex-nowrap items-end justify-end gap-x-4 w-full h-auto'>
                        <motion.div
                            initial={{ opacity: 0, x: 35 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.54, delay: 0.2, ease: easeOut }}
                            className='w-[65%] h-[75%]'>
                            <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-58 (1).webp" alt="" />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.56, delay: 0.3, ease: easeOut }}
                            className='w-[25%] h-[100%]'>
                            <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-138.webp" alt="" />
                        </motion.div>
                    </div>
                    <div className='flex flex-nowrap items-start justify-end w-full min-h-[10vh]'>
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.58, delay: 0.4, ease: easeOut }}
                            className='w-[60%] h-[100%]'>
                            <img className='w-full h-full object-cover' src="./pic/This-is-digital-LOW-RES-21 (1).webp" alt="" />
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className=' w-full h-auto xs:py-5 md:py-10 lg:py-14'>
                <div className='w-full h-auto xs:px-4 md:px-12 lg:px-16 xl:px-24'>
                    <div className='relative w-full py-10 font-serif leading-[1.3]'>
                        <div className='xs:text-[25px] md:text-[28.5px] lg:text-[31px] xl:text-[33px] font-normal tracking-[0.1px] leading-[1.3] text-gray-900'>
                            <h1>
                                Our Perks
                            </h1>
                        </div>
                        <div className='xs:text-[19px] md:text-[22px] lg:text-[26px] xl:text-[24px] font-normal text-[#8C8C8C]'>
                            <p>
                                We look after our Team
                            </p>
                        </div>
                        <div className='grid xs:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 xs:gap-x-5 md:gap-x-16 lg:gap-x-20 xs:gap-y-16 md:gap-y-20 xs:py-10 md:py-10 w-full h-auto xs:pt-12 md:pt-14 lg:pt-16 xl:py-20 '>
                            {
                                ourValues.map((item) => {
                                    return (
                                        <motion.div
                                            initial={{ opacity: 0, y: 30 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6, ease: easeOut }}
                                            viewport={{ once: true, }}
                                            key={item.key} className='flex flex-col items-start xs:gap-3 md:gap-4 font-serif'>
                                            <div>
                                                <p className='xs:text-3xl md:text-4xl text-[#2FEFA4]'>
                                                    {item.num}
                                                </p>
                                            </div>
                                            <div>
                                                <h1 className='xs:text-lg md:text-2xl text-gray-900'>
                                                    {item.title}
                                                </h1>
                                            </div>
                                            <div>
                                                <p className='xs:text-base md:text-lg leading-[1.8] text-gray-700'>
                                                    {item.para}
                                                </p>
                                            </div>
                                        </motion.div >
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            </section>

            <section className='flex items-center justify-center flex-col text-center xs:gap-y-7 md:gap-y-12 w-full h-auto px-5 xs:py-5 md:py-14 xl:py-14 bg-black text-white'>
                <div className='flex items-center justify-center w-full text-[17px] '>
                    <div className='w-4 h-4 rounded-full bg-[#00EB8F]'></div>
                </div>
                <div className='xs:text-[30px] md:text-[35px] xs:text-xl md:text-3xl lg:text-4xl xl:text-5xl font-serif leading-[1.2]'>
                    <p>View our current vacancies</p>
                </div>
                <div className='flex items-center justify-center gap-4'>
                    <button id='button-animation' className='flex items-center justify-center w-20 h-9 text-[17px] rounded-full border-[1px] border-gray-500'>
                        <FaLongArrowAltRight className='text-xl z-[2]' />
                    </button>
                </div>
            </section>
            
            <section className=' w-full h-auto xs:py-10 xl:py-14'>
                <div className='w-full h-auto xs:px-4 md:px-12 lg:px-16 xl:px-28'>
                    <div
                        className='relative w-full py-10 font-serif leading-[1.3]'>
                        <div className='xs:text-[23px] md:text-[26px] lg:text-[28px] xl:text-[29px] font-normal tracking-[0.1px] leading-[1.3] text-gray-900'>
                            <h1>
                                Our Open Positions
                            </h1>
                        </div>
                        <div className='xs:text-[23px] md:text-[25px] lg:text-[27px] xl:text-[28px] font-normal text-[#8C8C8C]'>
                            <p>
                                We need you!
                            </p>
                        </div>
                    </div>
                    <div className='grid grid-cols-1 xs:gap-x-5 md:gap-x-16 lg:gap-x-20 xs:gap-y-12 md:gap-y-20 xs:py-5 md:py-10 w-full h-auto'>
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: easeOut }}
                            viewport={{ once: true, amount: 0.4 }}
                            className='flex justify-start flex-wrap xs:gap-y-5 md:gap-y-0 w-full h-auto'>
                            <div className='flex flex-col xs:gap-y-3 md:gap-y-3 xs:w-[100%] md:w-[30%] '>
                                <div className='w-4 h-4 rounded-full bg-[#00EB8F] mb-2'></div>
                                <h1 className='text-2xl lg:text-3xl font-serif'>
                                    Interested in joining the team?
                                </h1>
                                <p>
                                    Full Time in Manchester
                                </p>
                            </div>
                            <div className='flex flex-col xs:w-[100%] md:w-[70%] xl:w-[55%] md:pl-14'>
                                <div className='w-5 h-5 rounded-full mb-5 xs:hidden md:inline-block'></div>
                                <div>
                                    <p className=' text-lg leading-[1.55] text-gray-800'>
                                        We’re always interested to hear from people looking to join the TiD team, across all channel areas and with varying levels of experience. Get in touch – we’d love to hear from you!
                                    </p>
                                </div>
                                <div className='flex gap-4 mt-5'>
                                    <p className='text-[20px] font-medium text-gray-950'>
                                        Find out more
                                    </p>
                                    <button id='button-animation' className='flex items-center justify-center w-[78px] h-[33px] rounded-full border-[1px] border-gray-500'>
                                        <FaLongArrowAltRight className='text-xl z-[2] text-gray-800' />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default CareersPage