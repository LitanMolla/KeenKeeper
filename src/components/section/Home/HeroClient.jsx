"use client"

import { useState, useEffect } from "react"

const HeroClient = () => {
    const [friends, setFriends] = useState([])
    useEffect(() => {
        const fetchFriends = async () => {
            try {
                const response = await fetch('/friends.json')
                if (!response.ok) {
                    throw new Error('Failed to fetch friends data')
                }
                const friendsData = await response.json()
                setFriends(friendsData || [])
            } catch (error) {
                console.error('Error fetching friends:', error)
            }
        }
        fetchFriends()
    }, [])

    const today = new Date()
    const onTrack = friends.filter(friend => friend.status === 'on-track').length
    const needAttention = friends.filter(friend => friend.status !== 'on-track').length
    const interactionsThisMonth = friends.filter(friend => {
        if (typeof friend.days_since_contact !== 'number') {
            return false
        }

        const lastInteractionDate = new Date(today)
        lastInteractionDate.setDate(today.getDate() - friend.days_since_contact)

        return (
            lastInteractionDate.getMonth() === today.getMonth() &&
            lastInteractionDate.getFullYear() === today.getFullYear()
        )
    }).length
    
    return (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="shadow shadow-gray-200 p-8 rounded-lg text-center duration-300 hover:scale-105 bg-white">
                <h3 className="font-semibold text-4xl">{friends.length}</h3>
                <p className="text-lg text-secondary">Total Friends</p>
            </div>
            <div className="shadow shadow-gray-200 p-8 rounded-lg text-center duration-300 hover:scale-105 bg-white">
                <h3 className="font-semibold text-4xl">{onTrack}</h3>
                <p className="text-lg text-secondary">On Track</p>
            </div>
            <div className="shadow shadow-gray-200 p-8 rounded-lg text-center duration-300 hover:scale-105 bg-white">
                <h3 className="font-semibold text-4xl">{needAttention}</h3>
                <p className="text-lg text-secondary">Need Attention</p>
            </div>
            <div className="shadow shadow-gray-200 p-8 rounded-lg text-center duration-300 hover:scale-105 bg-white">
                <h3 className="font-semibold text-4xl">{interactionsThisMonth}</h3>
                <p className="text-lg text-secondary">Interactions This Month</p>
            </div>
        </div>
    )
}

export default HeroClient
