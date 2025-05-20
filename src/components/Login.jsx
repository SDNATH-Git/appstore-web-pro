// import React, { use, useState } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router';
// import AuthProvider, { AuthContext } from '../components/Provider/AuthProvider';

// const Login = () => {

//     const { Login } = use(AuthContext)
//     const [error, setError] = useState();
//     const location = useLocation();
//     const Navigate = useNavigate();
//     // console.log(location);

//     const handleLogin = e => {
//         e.preventDefault();
//         const form = e.target;
//         const email = form.email.value;
//         const password = form.password.value;
//         // console.log({ email, password });

//         Login(email, password)
//             .then((userCredential) => {
//                 // Signed in 
//                 const user = userCredential.user;
//                 // console.log(user);
//                 Navigate(`${location.state ? location.state : "/"}`);

//             })
//             .catch((error) => {
//                 const errorCode = error.code;
//                 // const errorMessage = error.message;
//                 // alert(errorCode, errorMessage);
//                 setError(errorCode);
//             });


//     }

//     return (
//         <div className='flex items-center justify-center'>

//             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
//                 <h1 className='font-bold text-center mt-8 text-2xl'>Login your account</h1>
//                 <form onSubmit={handleLogin} className="card-body">
//                     <fieldset className="fieldset">
//                         {/* Email  */}
//                         <label className="label">Email</label>
//                         <input name='email' type="email" className="input" placeholder="Email" required />
//                         {/* passsword  */}
//                         <label className="label">Password</label>
//                         <input name='password' type="password" className="input" placeholder="Password" required />
//                         <div><a className="link link-hover">Forgot password?</a></div>

//                         {error && <p className='text-red-400'>{error}</p>}

//                         <button type='submit' className="btn btn-neutral mt-4">Login</button>
//                         <p className='font-semibold text-center py-3'>Dont’t Have An Account ? <Link to="/auth/Register" className='text-red-500'>Register</Link> </p>
//                     </fieldset>
//                 </form>
//             </div>

//         </div>
//     );
// };

// export default Login; <h1>Login pages</h1>

import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../components/Provider/AuthProvider';
import Swal from 'sweetalert2';
import { FcGoogle } from 'react-icons/fc';

const Login = () => {
    const { loginUser, googleLogin } = useContext(AuthContext);
    const [error, setError] = useState('');
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        // Password Validation
        const uppercase = /[A-Z]/.test(password);
        const lowercase = /[a-z]/.test(password);

        if (!uppercase || !lowercase || password.length < 6) {
            Swal.fire({
                icon: 'error',
                title: 'Invalid Password',
                text: 'Password must contain at least 6 characters, one uppercase, and one lowercase letter.'
            });
            return;
        }

        loginUser(email, password)
            .then(result => {
                Swal.fire({
                    icon: 'success',
                    title: 'Login Successful',
                    showConfirmButton: false,
                    timer: 1500
                });
                navigate(location.state || '/');
            })
            .catch(error => {
                setError(error.message);
                Swal.fire({
                    icon: 'error',
                    title: 'Login Failed',
                    text: error.message
                });
            });
    };

    const handleGoogleLogin = () => {
        googleLogin()
            .then(result => {
                Swal.fire({
                    icon: 'success',
                    title: 'Google Login Successful',
                    showConfirmButton: false,
                    timer: 1500
                });
                navigate(location.state || '/');
            })
            .catch(error => {
                Swal.fire({
                    icon: 'error',
                    title: 'Google Login Failed',
                    text: error.message
                });
            });
    };

    return (
        <div className='flex items-center justify-center min-h-screen bg-gray-100'>
            <div className="card bg-white w-full max-w-sm shadow-2xl p-5 rounded-md">
                <h1 className='font-bold text-center text-2xl'>Login your account</h1>
                <form onSubmit={handleLogin} className="card-body space-y-4">
                    <div>
                        <label className="label">Email</label>
                        <input name='email' type="email" className="input input-bordered w-full" placeholder="Email" required />
                    </div>
                    <div>
                        <label className="label">Password</label>
                        <input name='password' type="password" className="input input-bordered w-full" placeholder="Password" required />
                    </div>
                    <button type='submit' className="btn btn-neutral w-full">Login</button>
                    <button type="button" onClick={handleGoogleLogin} className="btn btn-outline btn-primary w-full flex items-center">
                        <FcGoogle size={18} />
                        <h1>Login with Google</h1>
                    </button>
                    <p className='text-center'>Don’t Have An Account? <Link to="/auth/Register" className='text-red-600'>Register</Link></p>
                </form>
            </div>
        </div>
    );
};

export default Login;
