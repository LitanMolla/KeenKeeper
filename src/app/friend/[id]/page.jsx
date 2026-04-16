'use client'

import { useParams } from "next/navigation"
import { useContext, useEffect, useState } from "react"
import Image from "next/image"
import { IoNotificationsSharp } from "react-icons/io5"
import { FiArchive, FiPhoneCall } from "react-icons/fi"
import { RiDeleteBin6Line } from "react-icons/ri"
import { LuMessageSquareMore } from "react-icons/lu"
import toast from "react-hot-toast"
import { ContextAPI } from "@/provider/ContextAPI"

const page = () => {
    const { id } = useParams()
    const [myFriend, setMyFriend] = useState({})
    const { timelineData, setTimelineData } = useContext(ContextAPI)?.data || []
    useEffect(() => {
        fetch('/friends.json').then(res => res.json()).then(data => {
            const friend = data.find(friend => friend.id == id)
            setMyFriend(friend)
        })
    }, [id])

    const { name, next_due_date, status, goal, bio, tags, days_since_contact, email, picture } = myFriend || {}

    const callFun = () => {
        toast.success(`Call with ${name}!`)
        const item = {
            id: timelineData.length + 1,
            type: "call",
            title: "Call",
            person: name,
            datetime: new Date()
        };
        setTimelineData([item, ...timelineData])
    }
    const textFun = () => {
        toast.success(`Text with ${name}!`)
        const item = {
            id: timelineData.length + 1,
            type: "text",
            title: "Text",
            person: name,
            datetime: new Date()
        };
        setTimelineData([item, ...timelineData])
    }
    const videoFun = () => {
        toast.success(`Video with ${name}!`)
        const item = {
            id: timelineData.length + 1,
            type: "video",
            title: "Video",
            person: name,
            datetime: new Date()
        };
        setTimelineData([item, ...timelineData])
    }
    return (
        <div className="my-10 md:my-20">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-10 md:my-15">
                    <div className="col-span-12 md:col-span-4 space-y-4">
                        <div className="p-6 rounded-lg shadow shadow-gray-300 duration-300 hover:scale-105 text-center space-y-2.5 bg-white">
                            <Image
                                alt={name}
                                src={picture}
                                height={80}
                                width={80}
                                className="rounded-full mx-auto bg-gray-200 border"
                            />
                            <h3 className="text-xl font-semibold">{name}</h3>
                            <button className={`${status == 'on-track' && "bg-green-500" || status == "overdue" && "bg-red-500" || status == "almost due" && "bg-yellow-500"} uppercase px-3 rounded-full text-sm font-medium py-1 text-white`}>{status}</button>
                            <br />
                            {tags?.map(tag => <button key={tag} className='uppercase mx-1 px-3 rounded-full bg-green-500/30 text-sm font-medium py-1'>{tag}</button>)}
                            <p className="italic text-secondary line-clamp-1">{bio}</p>
                            <p className="text-secondary">{email}</p>
                        </div>
                        <div className="rounded-lg shadow shadow-gray-300 hover:scale-105 p-6 duration-300 font-semibold flex justify-center items-center gap-3 bg-white">
                            <IoNotificationsSharp />
                            <p>Snooze 2 weeks</p>
                        </div>
                        <div className="rounded-lg shadow shadow-gray-300 hover:scale-105 p-6 duration-300 font-semibold flex justify-center items-center gap-3 bg-white">
                            <FiArchive />
                            <p>Archive</p>
                        </div>
                        <div className="rounded-lg shadow shadow-gray-300 hover:scale-105 p-6 duration-300 font-semibold flex justify-center items-center gap-3 text-red-500 bg-white">
                            <RiDeleteBin6Line />
                            <p>Delete</p>
                        </div>
                    </div>
                    <div className="md:col-span-8 col-span-12 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="px-4 py-8 shadow shadow-gray-300 rounded-lg bg-white text-center duration-300 hover:scale-105">
                                <h3 className="text-3xl font-semibold">{days_since_contact}</h3>
                                <p className="text-secondary">Days Since Contact</p>
                            </div>
                            <div className="px-4 py-8 shadow shadow-gray-300 rounded-lg bg-white text-center duration-300 hover:scale-105">
                                <h3 className="text-3xl font-semibold">{goal}</h3>
                                <p className="text-secondary">Goal (Days)</p>
                            </div>
                            <div className="px-4 py-8 shadow shadow-gray-300 rounded-lg bg-white text-center duration-300 hover:scale-105">
                                <h3 className="text-3xl font-semibold">{next_due_date}</h3>
                                <p className="text-secondary">Next Due</p>
                            </div>
                        </div>
                        {/* relation goal */}
                        <div className="p-6 rounded-lg shadow shadow-gray-300 duration-300 bg-white">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-medium">Relationship Goal</h3>
                                <button className="bg-background px-4 py-2 rounded-md border border-gray-200 cursor-pointer">Edit</button>
                            </div>
                            <p className="text-secondary text-lg">Connect every <span className="font-bold text-gray-900">{goal} days</span></p>
                        </div>
                        {/* quiq */}
                        <div className="p-6 rounded-lg shadow shadow-gray-300 duration-300 bg-white">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-medium">Quick Check-In</h3>

                            </div>
                            <div className="grid grid-cols-3 gap-4 mt-4">
                                <button onClick={callFun} className="rounded-lg p-4 bg-background border border-gray-200 text-center cursor-pointer duration-300 hover:bg-gray-200">
                                    <FiPhoneCall className="mx-auto mb-2 text-2xl" />
                                    <p>Call</p>
                                </button>
                                <button onClick={textFun} className="rounded-lg p-4 bg-background border border-gray-200 text-center cursor-pointer duration-300 hover:bg-gray-200">
                                    <LuMessageSquareMore className="mx-auto mb-2 text-2xl" />
                                    <p>Text</p>
                                </button>
                                <button onClick={videoFun} className="rounded-lg p-4 bg-background border border-gray-200 text-center cursor-pointer duration-300 hover:bg-gray-200">
                                    <FiPhoneCall className="mx-auto mb-2 text-2xl" />
                                    <p>Video</p>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page