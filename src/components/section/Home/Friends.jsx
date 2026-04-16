"use client"
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import FriendsCard from './FriendsCard'

const Friends = () => {
    // const response = await fetch('/friends.json')
    // const data = await response.json()
    // console.log(data)
    const [friends, setFriends] = useState([])
    useEffect(() => {
        fetch('/friends.json').then(res => res.json()).then(data => setFriends(data))
    }, [])
    // console.log(friends)
    return (
        <div className='container mb-10 md:mb-20'>
            <h2 className='font-semibold text-2xl'>Your Friends</h2>
            <div className="grid mt-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {friends.map(friend => (
                    <FriendsCard 
                    friend={friend}
                    key={friend.id}
                    />
                ))}
            </div>
        </div>
    )
}

export default Friends