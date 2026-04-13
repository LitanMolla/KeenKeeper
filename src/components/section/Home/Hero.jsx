import { FaPlus } from "react-icons/fa"

const Hero = () => {
    return (
        <div>
            <div className="container text-center mt-10 md:mt-20">
                <h1 className="text-3xl md:text-5xl font-bold">Friends to keep close in your life</h1>
                <p className="text-secondary mt-4 mb-8 max-w-[600px] mx-auto">Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.</p>
                <button className="btn-primary mx-auto"><FaPlus /> Add a Friend</button>
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="shadow shadow-gray-200 p-8 rounded-lg text-center duration-300 hover:scale-105 bg-white">
                        <h3 className="font-semibold text-4xl">10</h3>
                        <p className="text-lg text-secondary">Total Friends</p>
                    </div>
                </div>
                <hr className="border-gray-200 my-10" />
            </div>
        </div>
    )
}

export default Hero