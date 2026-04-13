import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import NavLink from '../ui/NavLink'
import { RiHome2Line } from 'react-icons/ri'
import { FaRegClock } from 'react-icons/fa'
import { ImStatsDots } from 'react-icons/im'

const Header = () => {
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
                    <ul className='flex gap-4 items-center'>
                        <li><NavLink href={'/'}><RiHome2Line />Home</NavLink></li>
                        <li><NavLink href={'/timeline'}><FaRegClock />Timeline</NavLink></li>
                        <li><NavLink href={'/stats'}><ImStatsDots />Stats</NavLink></li>
                    </ul>
                </div>
            </nav>
        </header>
    )
}

export default Header