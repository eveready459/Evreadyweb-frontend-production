import Image from "next/image"

const EmpIntroSection=()=>{
    return(
        <>
         <div className="flex gap-6 w-full mt-10 pb-14 px-13 max-xl:px-5 max-lg:flex-wrap max-lg:px-0 bg-white max-md:pb-8">
            <Image src="/images/vasicon.svg" alt="" width={248} height={189}/>
            
         </div>
        </>
    )
}

export default EmpIntroSection