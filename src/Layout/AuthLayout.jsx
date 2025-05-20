import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div>
            <div>
                <Navbar></Navbar>
            </div>
            <div className='bg-gray-100 lg:py-14 '>
                <div className='w-11/12 mx-auto '>
                    <Outlet></Outlet>
                </div>

            </div>

        </div>
    );
};

export default AuthLayout;