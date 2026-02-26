import React from 'react'
import Employee from '../pages/Employee'
import notes from "../assets/notes.svg"
import storage from "../assets/storage.svg";
import emp5 from "../assets/emp_5.png";



const Header = () => {
    return (
        <div className='flex flex-col gap-4'>

            <div className='p-4 bg-[#FFFFFF] rounded-3xl'>
                <div className='flex flex-col lg:flex-row lg:justify-between lg:items-center items-start'>
                    <span className='text-lg font-semibold'>People</span>

                    <div className='flex justify-between items-center gap-2'>
                        <span className='py-3 px-4 rounded-full border border-[#E5E5E4]'>MST</span>

                        <div className='flex justify-between items-center lg:gap-2 py-1 px-1 rounded-full border border-[#E5E5E4]'>
                            <div className='px-1 flex items-center space-x-2.5'>

                                <i className="fa-regular fa-clock"></i>
                                <span className='text-sm'>02:03:20</span>
                            </div>
                            <img src={notes} alt="notes" className='w-8 h-8 lg:w-10 lg:h-10 bg-[#F7F7F7] rounded-full p-2' />
                        </div>

                        <div className='flex justify-between items-center gap-5  px-2 py-2 rounded-full border border-[#E5E5E4] relative'>
                            <img src={storage} alt="storage" className='w-5 h-5 ' />
                            <div className='absolute w-2 h-2 rounded-full bg-amber-600 top-1.5 right-3'>

                            </div>
                        </div>

                        <div className='flex justify-between items-center gap-5  px-3 py-3 rounded-full'>
                            <img src={emp5} alt="storage" className='w-10 h-10' />
                        </div>


                    </div>
                </div>
            </div>
            <Employee />
        </div>

    )
}

export default Header