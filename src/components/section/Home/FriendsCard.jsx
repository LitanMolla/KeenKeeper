"use client"

import Image from "next/image"
import Link from "next/link"

const FriendsCard = ({friend}) => {
    const {name, next_due_date, status, goal, bio, tags, days_since_contact, email, picture, id} = friend || {}

    return (
        <Link href={`/friend/${id}`} className="text-center shadow shadow-gray-300 duration-300 hover:scale-105 rounded-lg p-6 bg-white space-y-2">
            <Image
                alt={name}
                src={picture}
                height={80}
                width={80}
                className='rounded-full size-20 object-cover mx-auto'
            />
            <h3 className='text-xl font-semibold'>{name}</h3>
            <p className='text-secondary'>{days_since_contact}d ago</p>
            {tags?.map(tag=><button key={tag} className='uppercase mx-1 px-3 rounded-full bg-green-500/30 text-sm font-medium py-1'>{tag}</button>)}
            <br />
            <button className={`${status == 'on-track' && "bg-green-500" || status == "overdue" && "bg-red-500" || status == "almost due" && "bg-yellow-500"} uppercase px-3 rounded-full text-sm font-medium py-1 text-white`}>{status}</button>
        </Link>
    )
}

export default FriendsCard