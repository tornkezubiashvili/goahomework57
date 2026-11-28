import React, { useContext } from 'react'
import ProfileSRC from '../../public/img/userprofile.png'
import { UserContext } from '../App';

function UserProfile() {
    const { user, setUser,userkey, setuserkey } = useContext(UserContext);

    function exit(){
        setUser(user[userkey].bolean = false)
    }
    console.log(user.bolean)
    return (
        <>
            <div className='flex items-center justify-center gap-3'>
                <img src={ProfileSRC} alt="" className='w-20' />
                <div>
                    <p>{user[userkey].name}</p>
                    <p>{user[userkey].surname}</p>
                </div>
                <button onClick={exit} className='cursor-pointer'><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="30px" width="30px" fill="#1f1f1f"><path d="M5,21q-0.83,0-1.41-0.59T3,19V15H5v4H19V5H5V9H3V5Q3,4.17 3.59,3.59T5,3H19q0.83,0 1.41,0.59T21,5V19q0,0.82-0.59,1.41T19,21H5Zm5.5-4L9.1,15.55L11.65,13H3V11h8.65L9.1,8.45L10.5,7l5,5l-5,5Z"/></svg></button>
            </div>


        </>
    )
}

export default UserProfile