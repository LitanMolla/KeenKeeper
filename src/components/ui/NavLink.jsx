'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"

const NavLink = ({ href, children }) => {
    const path = usePathname();
    const isActive = href == path;
    return <Link className={`${isActive ? 'btn-primary' : "text-secondary hover:text-primary"} duration-300 font-medium flex items-center gap-2`} href={href}>{children}</Link>
}

export default NavLink