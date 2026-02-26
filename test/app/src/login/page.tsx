
import React from 'react'
import Account from '@/components/auth/Account'
export default function page() {

    return (
        <div className="bg-gray-200 h-screen flex justify-center items-center p-24">

            <div className="text-black flex-1">
                <div className="text-blue-600 text-6xl font-bold">
                    Facebook
                </div>
                <h3 className="text-2xl mt-4 w-150">
                    Connect with friend and the world around you on Facebook
                </h3>
            </div>

            <div className="flex-1 flex justify-center">
                <Account />
            </div>

        </div>
    )
}