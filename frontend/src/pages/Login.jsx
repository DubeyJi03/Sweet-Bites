import React from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import login from "../assets/login.png";
import { loginUser } from '../redux/slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { mergeCart } from '../redux/slices/cartSlice';


const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [successMessage, setSuccessMessage] = useState(null); // NEW STATE
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { user, guestId, loading } = useSelector((state) => state.auth);
    const { cart } = useSelector((state) => state.cart);

    // get redirect parameter and check if its chechkout or something
    const redirect = new URLSearchParams(location.search).get("redirect") || "/";
    const isCheckoutRedirect = redirect.includes("checkout");

    useEffect(() => {
        if (user) {
            if (cart?.products.length > 0 && guestId) {
                dispatch(mergeCart({ guestId, userId: user._id })).then(() => {
                    navigate(isCheckoutRedirect ? "/checkout" : "/");
                });
            } else {
                navigate(isCheckoutRedirect ? "/checkout" : "/");
            }
        }
    }, [user, navigate, isCheckoutRedirect, cart, guestId, dispatch]);

    // NEW useEffect to check for success message
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        if (params.get("resetSuccess")) {
            setSuccessMessage("Password reset successfully! You can now log in with your new password.");
        }
    }, [location.search]);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginUser({ email, password }));
    };

    return (
        <div className='flex'>
            <div className='w-full md:w-1/2 flex-col justify-center items-center p-8 md:p-12'>
                <form onSubmit={handleSubmit}
                    className='w-full max-w-md bg-white p-8 rounded-lg border shadow-sm lg:ml-40 lg:mt-9'>
                    <div className='flex justify-center mb-6 '>
                        <h2 className='text-xl font-medium '>Sweet Bites</h2>
                    </div>
                    <h2 className='text-2xl font-bold text-center mb-6 '>Hey there! 👋🏻</h2>
                    <p className='text-center mb-6'>
                        Enter Your username and password to Login
                    </p>

                    {/* DISPLAY SUCCESS MESSAGE */}
                    {successMessage && <p className='text-green-500 text-center mb-4'>{successMessage}</p>}

                    <div className='mb-4'>
                        <label className='block text-sm font-semibold mb-2'>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className='w-full p-2 border rounded'
                            placeholder='Enter your email address' />
                    </div>
                    <div className='mb-4 '>
                        <label className='block text-sm font-semibold mb-2'>Password</label>
                        <input type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className='w-full p-2 border rounded'
                            placeholder='Enter your password' />
                    </div>

                    <div className='text-right mb-4'>
                        <Link to="/forgot-password" className='text-sm text-blue-500 hover:underline'>
                            Forgot Password?
                        </Link>
                    </div>

                    <button type="submit" className='w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition'>{loading ? "loading..." : "Sign In"}</button>
                    <p className='mt-6 text-center text-sm'>Don't have an account ?
                        <Link to={`/register?redirect=${encodeURIComponent(redirect)}`}
                            className="text-blue-500">
                            Register</Link>
                    </p>
                </form>
            </div>
            <div className='hidden md:block w-1/2 bg-gray-800 '>
                <div className='h-full felx flex-col justify-center items-center'>
                    <img src={login} alt="login to Account" className='h-[650px] w-full object-cover ' />
                </div>
            </div>
        </div>
    );
};

export default Login;