import React from 'react';
// import { useLocation } from 'react-router-dom'
// import Register from '../Register';
// import Login from '../Login';
// import { useLocation } from 'react-router-dom';

const AuthWrapper = ({children}) => {

    //  const {pathname} = useLocation();

    //  const childrenComponent = pathname === '/login' ? <Login/> : <Register/>

  return (
    <div className='flex !h-full  bg-card sm:!bg-transparent rounded-xl sm:rounded-none sm:!h-[700px] !w-full justify-center items-stretch' >
     
      <div className='text-TextColor bg-card !rounded-xl sm:rounded-none m-4 sm:!m-0 sm:!bg-[url(/assets/images/png/auth-bg.jpg)] bg-cover flex bg-center !h-full !w-[100%] sm:!w-[50%] sm:rounded-tl-xl sm:rounded-bl-xl' >
          <div className='bg-transparent sm:!bg-AuthBg w-full !h-full flex flex-col justify-center sm:px-10 sm:rounded-tl-xl sm:rounded-bl-xl'>
            <div className="bg-transparent hidden  sm:flex flex-col justify-center text-white-1000 items-center gap-2">
                <h2 className='text-4xl text-center font-semibold mb-6'>Stream DFS</h2>
                <h4 className='text-2xl text-center font-semibold'>Hey! Welcome</h4>
              <p className='text-sm '>Join Us and give Information to people</p>
            </div>
          <div className='flex sm:hidden'>

           {children}
          </div>
        </div>
      </div>
    
      <div className='hidden sm:flex !w-[50%] h-full'> 
      {children}
      </div>
    </div>
  );
};

export default AuthWrapper;
