import React, { useContext } from 'react'
import logo from '../reactcss/public/img/logo.jpg'
import { Link } from 'react-router-dom';
import { UserContext } from './src/App';
import UserProfile from './src/component/UserProfile';


function Header() {
  const { user, setUser, userkey, setuserkey } = useContext(UserContext);


  return (
    <>

      <div className='flex w-[80%] items-center justify-between pt-5'>
        <div className='flex w-[70%] items-center justify-center gap-8'>
          <Link to={'/'}><img className='w-12.5 rounded-[10px]' src={logo} alt="" /></Link>
          <h1>ჩემთვის</h1>
          <h1>ჩემი ბიზნესისთვის</h1>
          <h1>ჩემთვის</h1>

        </div>

        {

          user.length > 0 ?
            user[userkey].bolean === true ? <UserProfile /> : <div className='flex items-center justify-center w-[30%] gap-3' >

              <Link to={'Register'} className='bg-[#eee7d3] p-2 rounded-[10px] w-25 text-[17px] cursor-pointer flex items-center justify-center'>Register</Link>
              <Link to={'Login'} className='bg-[#eee7d3] p-2 rounded-[10px] w-25 text-[17px] cursor-pointer flex items-center justify-center'>Login</Link>

            </div> : <div className='flex items-center justify-center w-[30%] gap-3' >

              <Link to={'Register'} className='bg-[#eee7d3] p-2 rounded-[10px] w-25 text-[17px] cursor-pointer flex items-center justify-center'>Register</Link>
              <Link to={'Login'} className='bg-[#eee7d3] p-2 rounded-[10px] w-25 text-[17px] cursor-pointer flex items-center justify-center'>Login</Link>

            </div>
        }
      </div>



    </>
  )

}

export default Header