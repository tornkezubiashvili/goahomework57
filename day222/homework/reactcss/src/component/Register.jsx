import React, { useContext } from 'react'
import { UserContext } from '../App';
import { useNavigate } from 'react-router-dom';
import Homepaje from '../../Homepaje';


function Register() {

    const { user, setUser,userkey, setuserkey} = useContext(UserContext);
    const navigate = useNavigate();
    function userState(e) {
        e.preventDefault()


        setUser(prev => {
            return ([
                ...prev,
                {
                    name: e.target.name.value,
                    surname: e.target.surname.value,
                    email: e.target.email.value,
                    password: e.target.password.value,
                    bolean: true
                }
            ])
        })
        setuserkey(user.length)
       
    }
    navigate('/')
    
    return (
        <>
            <form onSubmit={userState} className='flex flex-col items-center justify-center gap-5'>
                <input type="text" minLength={2} maxLength={10} placeholder='name' name='name' className='bg-[#eee7d3] w-100 h-9 rounded-[10px] px-4 font-25' />
                <input type="text" minLength={4} maxLength={15} placeholder='surname' name='surname' className='bg-[#eee7d3] w-100 h-9 rounded-[10px] px-4 font-25' />
                <input type="email" minLength={4} placeholder='email' name='email' className='bg-[#eee7d3] w-100 h-9 rounded-[10px] px-4 font-25' />
                <input type="password" minLength={8} maxLength={15} placeholder='password' name='password' className='bg-[#eee7d3] w-100 h-9 rounded-[10px] px-4 font-25' />
                <button type='submit' className='bg-[#eee7d3] w-40 rounded-[10px] h-10 cursor-pointer'>Submit</button>
            </form>
        </>
    )
}

export default Register