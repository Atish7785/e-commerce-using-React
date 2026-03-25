import React from 'react'
import './footer.css'
import { FaPiggyBank } from "react-icons/fa6";
import { TbTruckDelivery } from "react-icons/tb";
import { FaPhone } from "react-icons/fa";
import { IoMdWallet } from "react-icons/io";

function Footer() {
    return (
        <>
            <div className='footer'>
                <div className='container'>
                    <div className='left-box'>
                        <div className='box'>
                            <div className='icon_box'>
                                <FaPiggyBank />
                            </div>
                            <div className='detaile'>
                                <h3>Great Saving</h3>
                                <p>
                                    Lorem ipsum dolor sit amt.
                                </p>

                            </div>

                        </div>
                        <div className='box'>
                            <div className='icon_box'>
                                <TbTruckDelivery />
                            </div>
                            <div className='detaile'>
                                <h3>Free delivery</h3>
                                <p>
                                    Lorem ipsum dolor sit amt.
                                </p>

                            </div>
                        </div>
                        <div className='box'>
                            <div className='icon_box'>
                                <FaPhone />
                            </div>
                            <div className='detaile'>
                                <h3>24x7 Support</h3>
                                <p>
                                    Lorem ipsum dolor sit amt.
                                </p>

                            </div>
                        </div>
                        <div className='box'>
                            <div className='icon_box'>
                                <IoMdWallet />
                            </div>
                            <div className='detaile'>
                                <h3>money back</h3>
                                <p>
                                    Lorem ipsum dolor sit amt.
                                </p>

                            </div>
                        </div>


                    </div>
                    <div className='right_box'>
                        <div className='header'>
                            <img src='image/logo.png' alt='' />
                            <p>Lorem ipsum dolor lor sit amet consectetur sit lor sit amet consectetur amet consectetur adipisicing elit.</p>
                        </div>
                        <div className='bottom'>
                            <div className='box'>
                                <h3>Your Account</h3>
                                <ul>
                                    <li>About us</li>
                                    <li>Account</li>
                                    <li>Payment</li>
                                    <li>sales</li>
                                </ul>
                            </div>
                            <div className='box'>
                                <h3>products</h3>
                                <ul>
                                    <li>Delivery</li>
                                    <li>Track Order</li>
                                    <li>New Product</li>
                                    <li>old product</li>
                                </ul>
                            </div>
                            <div className='box'>
                                <h3>contact us</h3>
                                <ul>
                                    <li>4005, silver Business PointIndia</li>
                                    <li>+(91)9999999999</li>
                                    <li>info@gmail.com</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Footer