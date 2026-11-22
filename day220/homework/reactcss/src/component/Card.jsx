import React from 'react'
import bankcard from '../../public/img/bankcard.jpg'

function Card() {
    return (
        <>
            <div className='bg-[#eee7d3] w-[600px]  h-[250px] rounded-[10px] p-5 flex flex-col gap-7'>
                <h1>300₾</h1>
                <div className='flex'>
                    <p>300₾</p>
                    <p>300$</p>
                    <p>300€</p>
                </div>
                <div className='flex'>
                    <div className='flex'>
                        <img src={bankcard} alt="" />
                        <div className='flex flex-col'>
                            <p>ბარათი</p>
                            <p>CARD</p>
                        </div>
                    </div>
                    <p>300₾</p>
                </div>

            </div>
        </>
    )
}

export default Card