"use client"

import { FaFileVideo } from "react-icons/fa"
import { LuMessageSquareMore } from "react-icons/lu"
import { TbPhoneCalling } from "react-icons/tb"

const TimeLineCard = ({ item }) => {
    const { type, title, person, datetime } = item || {}
    const formatted = datetime.toLocaleString("en-BD", {
        dateStyle: "medium",
        timeStyle: "short",
    });
    console.log(formatted)
    return (
        <div className="p-4 rounded-lg shadow shadow-gray-300 bg-white">
            <div className="flex gap-6 items-center">
                {type == "call" && <TbPhoneCalling className="text-2xl" /> || type == "text" && <LuMessageSquareMore className="text-2xl" /> || type == "video" && <FaFileVideo className="text-2xl" />}
                <div className="">
                    <h4>{title} with {person}</h4>
                    <p className="text-secondary">{formatted}</p>
                </div>
            </div>
        </div>
    )
}

export default TimeLineCard