import React from 'react'
import bankcard from '../../public/img/bankcard.jpg'

function Card() {
    return (
        <>
            <div className='bg-[#eee7d3] w-150  h-62.5 rounded-[10px] p-5 flex flex-col gap-7 '>
                <h1 className='text-[25px] font-medium'>300₾</h1>
                <div className='flex gap-3'>
                    <p>300₾</p>
                    <p>300$</p>
                    <p>300€</p>
                </div>
                <div className='flex  items-center justify-between'>
                    <div className='flex'>
                        <img src={bankcard} alt="" className='w-30 relative right-5' />
                        <div className='flex flex-col items-center justify-center'>
                            <p>ბარათი</p>
                            <p>CARD</p>
                        </div>
                    </div>
                    <p className='text-[18px] font-medium'>300₾</p>
                </div>

            </div>
        </>
    )
}

export default Card