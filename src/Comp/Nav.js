import React from 'react'
import { MdLocalShipping } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { LuLogIn } from "react-icons/lu";
import './nav.css'
import { useAuth0 } from "@auth0/auth0-react";
import { MdLogout } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { Link } from 'react-router-dom';



function Nav({search,setSearch,searchproduct}) {
    const { loginWithRedirect, logout, isAuthenticated, user } = useAuth0();
    return (
        <div className='header'>
            <div className='top_header'>
                <div className='icon'>
                    <MdLocalShipping />
                </div>
                <div className='info'>
                    <p>free shipping when shopping upto $1000</p>
                </div>
            </div>
            <div className='mid_header'>
                <div className='logo'>
                    <img src='image/logo.png' alt='' />
                </div>
                <div className='search-box'>
                    <input type='text' value={search} placeholder='search' onChange={(e)=> setSearch(e.target.value)}/>
                    <button onClick={()=> searchproduct()}><IoSearch /></button>
                </div>
                {
                    isAuthenticated ?
                        //logout button
                        <div className='user'>
                            <div className='icon'>
                                <MdLogout />
                            </div>
                            <div className='btn'>
                                <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>LogOut</button>
                            </div>
                        </div>
                        :
                        //login button
                        <div className='user'>
                            <div className='icon'>
                                <LuLogIn />
                            </div>
                            <div className='btn'>
                                <button onClick={() => loginWithRedirect()}>Login</button>
                            </div>
                        </div>
                }


            </div>
            <div className='last_header'>
                <div className='user_profile'>
                    { //user profile will show here
                        isAuthenticated ?
                            <>
                                <div className='icon'>
                                    <FaUser />
                                </div>
                                <div className='info'>

                                    <h2>{user.name}</h2>
                                    <p>{user.email}</p>
                                </div>
                            </>
                            :
                            <>
                                <div className='icon'>
                                    <FaUser />
                                </div>
                                <div className='info'>
                                    <p>Please Login</p>
                                </div>
                            </>
                    }
                </div>
                <div className='nav'>
                <ul>
                    <li><Link to='/' className='link'>Home</Link></li>
                    <li><Link to='/shop' className='link'>Shop</Link></li>
                    <li><Link to='/cart' className='link'>Cart</Link></li>
                    <li><Link to='/about' className='link'>About</Link></li>
                    <li><Link to='/contact' className='link'>Contact</Link></li>
                </ul>
                </div>
                <div className='offer'>
                    <p>Flat 10% over all iphone</p>
                </div>
            </div>
        </div>
    )
}

export default Nav