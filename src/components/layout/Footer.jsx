import Image from "next/image"
import Link from "next/link"

const Footer = () => {
  return (
    <footer className="bg-primary pt-10 md:pt-20">
        <div className="container text-center">
            <Image
            alt="Logo"
            src="/logo-xl.png"
            height={61}
            width={412}
            className="mx-auto"
            />
            <p className="text-white/70 mt-4">Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.</p>
            <nav className="text-center mt-6">
                <h4 className="text-xl font-medium text-white">Social Links</h4>
                <ul className="flex gap-4 justify-center mt-4">
                    <li><Link href="/"><Image alt="Instagram" src="/instagram.png" height={40} width={40} className="bg-white size-10 rounded-full duration-300 hover:scale-105 hover:bg-gray-100" /></Link></li>
                    <li><Link href="/"><Image alt="facebook.png" src="/facebook.png" height={40} width={40} className="bg-white size-10 rounded-full duration-300 hover:scale-105 hover:bg-gray-100" /></Link></li>
                    <li><Link href="/"><Image alt="twitter.png" src="/twitter.png" height={40} width={40} className="bg-white size-10 rounded-full duration-300 hover:scale-105 hover:bg-gray-100" /></Link></li>
                </ul>
            </nav>
            <hr className="border-white/20 mt-10 mb-8" />
            <div className="flex flex-wrap justify-center gap-6 md:justify-between text-[#FAFAFA]/70 mb-8">
                <p>© 2026 KeenKeeper. All rights reserved.</p>
                <nav>
                    <ul className="flex gap-4 flex-wrap">
                        <li><Link href="/" className="duration-300 hover:text-white">Privacy Policy</Link></li>
                        <li><Link href="/" className="duration-300 hover:text-white">Terms of Service</Link></li>
                        <li><Link href="/" className="duration-300 hover:text-white">Cookies</Link></li>
                    </ul>
                </nav>
            </div>
        </div>
    </footer>
  )
}

export default Footer