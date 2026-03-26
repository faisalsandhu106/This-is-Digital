import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaLongArrowAltRight } from "react-icons/fa";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { RiCloseLargeLine } from "react-icons/ri";
import { motion } from 'motion/react';

const Header = () => {
  const [isMenu, setIsmenu] = useState(false)
  const openMenu = () => {
    setIsmenu(!isMenu)
  }

  return (
    <header className='sticky top-0 z-[99] flex items-center justify-between w-[100%] h-auto xs:py-5 md:py-6 lg:py-6 xs:px-4 md:px-8 lg:px-14 backdrop-blur-xl'>
      {/* site logo */}
      <NavLink to={'./'} className='hover:scale-95 cursor-pointer duration-150'>
        <h1 className='flex items-center xs:text-[20px] md:text-[27px] font-normal'>
          this is digital
          <div className='w-2 h-2 rounded-full xs:mt-[8px] md:mt-3 ml-[2px] bg-[#00EB8F]'></div>
        </h1>
      </NavLink>

      {/* Desktop Nav Links */}
      <nav className=' relative flex xs:hidden lg:inline-flex'>
        <ul className='flex items-center justify-between lg:gap-6 xl:gap-9 w-auto text-[1em]'>
          <li id='underLine-animation'><NavLink to={'./aboutPage'}>About</NavLink></li>
          <li id='underLine-animation'><NavLink to={'./servicePage'}>Services</NavLink></li>
          <li id='underLine-animation'><NavLink to={'./workPage'}>Work</NavLink></li>
          <li id='underLine-animation'><NavLink to={'./culturePage'}>Culture</NavLink></li>
          <li id='underLine-animation'><NavLink to={'./careersPage'}>Careers</NavLink></li>
          <NavLink to={'./contactPage'}>
            <button id='button-animation' className='flex items-center justify-center ml-5 w-36 h-10 text-[1em] rounded-full border-[1px] border-gray-500'>
              <p className='z-[2] font-normal '>
                Contact Us
              </p>
              <FaLongArrowAltRight className='ml-2 text-xl z-[2] text-gray-800' />
            </button>
          </NavLink>
        </ul>
      </nav>

      {/* Responsive Button & NavLinks */}

      {
        isMenu ?
          <div onClick={openMenu} className='text-2xl font-semibold xs:inline-flex lg:hidden'>
            <RiCloseLargeLine />
          </div>
          :

          <div onClick={openMenu} className='text-2xl font-semibold xs:inline-flex lg:hidden'>
            <HiOutlineMenuAlt3 />
          </div>
      }

      {
        isMenu && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className='absolute z-[99] top-[100%] left-0 flex items-center flex-col px-5 pb-10 w-full h-auto bg-white overflow-hidden'>
            <nav className='flex mt-12'>
              <ul className='flex items-center justify-between flex-col gap-y-6 text-[23px] font-medium'>
                <li id='underLine-animation'><NavLink onClick={openMenu} to={'./aboutPage'}>About</NavLink></li>
                <li id='underLine-animation'><NavLink onClick={openMenu} to={'./servicePage'}>Services</NavLink></li>
                <li id='underLine-animation'><NavLink onClick={openMenu} to={'./workPage'}>Work</NavLink></li>
                <li id='underLine-animation'><NavLink onClick={openMenu} to={'./culturePage'}>Culture</NavLink></li>
                <li id='underLine-animation'><NavLink onClick={openMenu} to={'./careersPage'}>Careers</NavLink></li>
                <NavLink onClick={openMenu} to={'./contactPage'}>
                  <button id='button-animation' className='flex items-center justify-center ml-5 w-40 h-10 text-[17px] rounded-full border-[1px] border-gray-500'>
                    Contact Us
                    <FaLongArrowAltRight className='ml-2 text-2xl text-gray-800' />
                  </button>
                </NavLink>
              </ul>
            </nav>
          </motion.div>
        )
      }
    </header>
  )
}

export default Header