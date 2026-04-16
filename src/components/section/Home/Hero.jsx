import { FaPlus } from "react-icons/fa"
import HeroClient from "./HeroClient"

const Hero = () => {
    return (
        <div>
            <div className="container text-center mt-10 md:mt-20">
                <h1 className="text-4xl md:text-5xl font-bold">Friends to keep close in your life</h1>
                <p className="text-secondary mt-4 mb-8 max-w-[600px] mx-auto">Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.</p>
                <button className="btn-primary mx-auto"><FaPlus /> Add a Friend</button>
                <HeroClient/>
                <hr className="border-gray-200 my-10" />
            </div>
        </div>
    )
}

export default Hero