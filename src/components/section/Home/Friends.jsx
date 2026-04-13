import Image from 'next/image'
import React from 'react'

const Friends = () => {
    return (
        <div className='container mb-10 md:mb-20'>
            <h2 className='font-semibold text-2xl'>Your Friends</h2>
            <div className="grid mt-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center shadow shadow-gray-300 duration-300 hover:scale-105 rounded-lg p-6 bg-white space-y-2">
                    <Image
                        alt='Avatar'
                        src="https://images.pexels.com/photos/28485858/pexels-photo-28485858.jpeg"
                        height={80}
                        width={80}
                        className='rounded-full size-20 object-cover mx-auto'
                    />
                    <h3 className='text-xl font-semibold'>David Kim</h3>
                    <p className='text-secondary'>62d ago</p>
                    <button className='uppercase px-3 rounded-full bg-green-500/30 text-sm font-medium py-1'>work</button>
                    <button className='uppercase px-3 rounded-full bg-yellow-500/50 text-sm font-medium py-1 text-white'>Almost Due</button>
                </div>
            </div>
        </div>
    )
}

export default Friends