import React from 'react';
import error from "../assets/404.png";

const ErrorPages = () => {
    return (
        <div className='flex justify-center '>
            <img className='w-[500px] h-[400px] ' src={error} alt="" />
        </div>
    );
};

export default ErrorPages;