"use client"
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import NavLink from '../ui/NavLink'
import { RiHome2Line } from 'react-icons/ri'
import { FaRegClock } from 'react-icons/fa'
import { ImStatsDots } from 'react-icons/im'
import { GiHamburgerMenu } from 'react-icons/gi'
import { MdClose } from 'react-icons/md'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }

    return (
        <header className='py-4 bg-white shadow shadow-gray-100 sticky top-0'>
            <nav className="container">
                <div className="flex justify-between items-center">
                    <Link href={'/'}>
                        <Image
                            alt='Logo'
                            src='/logo.png'
                            height={31}
                            width={141}
                        />
                    </Link>
                    
                    {/* Desktop Menu */}
                    <ul className='md:flex gap-4 items-center hidden'>
                        <li><NavLink href={'/'}><RiHome2Line />Home</NavLink></li>
                        <li><NavLink href={'/timeline'}><FaRegClock />Timeline</NavLink></li>
                        <li><NavLink href={'/stats'}><ImStatsDots />Stats</NavLink></li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <button 
                        onClick={toggleMenu}
                        className='md:hidden text-2xl cursor-pointer'
                        aria-label='Toggle menu'
                    >
                        {isOpen ? <MdClose /> : <GiHamburgerMenu />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <ul className='md:hidden flex flex-col gap-3 mt-4 pb-4 border-t border-gray-200 pt-4 text-center justify-center items-center'>
                        <li><NavLink href={'/'}><RiHome2Line />Home</NavLink></li>
                        <li><NavLink href={'/timeline'}><FaRegClock />Timeline</NavLink></li>
                        <li><NavLink href={'/stats'}><ImStatsDots />Stats</NavLink></li>
                    </ul>
                )}
            </nav>
        </header>
    )
}

export default Header