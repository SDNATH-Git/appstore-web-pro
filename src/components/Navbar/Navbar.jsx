

import React, { use } from 'react';
import applogo from "../../assets/applogo1.png";
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';

const Navbar = () => {
    const { user, Logout } = use(AuthContext);
    const navigate = useNavigate();

    const handleLogOut = () => {
        Logout()
            .then(() => {
                Swal.fire("Logged out", "You have been successfully logged out.", "success");
            })
            .catch((error) => {
                Swal.fire("Error", error.message, "error");
            });
    };

    return (
        <div className="navbar bg-base-100 shadow-sm md:px-3 fixed top-0 left-0 w-full z-50 ">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-semibold"
                    >
                        <li><Link to="/">Apps</Link></li>
                        <li><Link to="/my-profile">My Profile</Link></li>
                    </ul>
                </div>
                <div className='flex items-center'>
                    <img className='w-10 h-10' src={applogo} alt="App Logo" />
                    <h1 className='text-xl font-bold text-blue-500 italic'>App<span className='italic text-amber-600'>Store</span> </h1>

                </div>
            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 font-semibold">
                    <li><Link to="/">Apps</Link></li>
                    <li><Link to="/my-profile">My Profile</Link></li>
                </ul>
            </div>

            <div className="navbar-end gap-3">
                {user?.photoURL && (
                    <img className='rounded-full w-12 h-12' src={user.photoURL} alt="User" />
                )}
                {user ? (
                    <button onClick={handleLogOut} className='btn btn-primary px-5 font-bold'>LogOut</button>
                ) : (
                    <Link to="/auth/Login" className='btn btn-primary px-5 font-bold'>Login</Link>
                )}
            </div>
        </div>
    );
};

export default Navbar;
