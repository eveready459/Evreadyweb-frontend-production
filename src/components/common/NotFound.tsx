import Image from 'next/image'
import React from 'react'

const NotFound = () => {
    return (
        <>      <div className="relative h-[580px] max-md:h-[380px]">
            <div
                className={`absolute h-full inset-0 flex items-center justify-center bg-[#f5f5f5] border border-[#ff9599] transition-opacity duration-500 `}
            >
                <div className="relative text-center">
                    <Image
                        src="/images/not-found-img.png"
                        alt="Logo"
                        width={110}
                        height={80}
                        className="relative z-10 mx-auto max-md:max-w-[70px]"
                        priority
                    />
                    <h2 className="text-[28px] max-md:text-[22px] text-black font-bold my-3">No Products Found</h2>
                    <p className="text-[16px] max-md:text-[14px]">Your search did not match any products. <br />Please try again. </p>
                </div>
            </div>
        </div>
        </>
    )
}

export default NotFound