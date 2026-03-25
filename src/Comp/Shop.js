import React, { useState } from 'react'
import './shop.css'
import { AiOutlineClose } from "react-icons/ai";
import { FaHeart } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";


function Shop({ shop,filter,allcatefilter,addtocart }) {

    //Toggle Product Detail
    const[showDetail, setShowDetail]=useState(false)
    //Showing detail in detailPage
    const [detail,setDetail]=useState([])
    //Showing DetailBox
    const detailpage=(product)=>{
        const detaildata=([{product}])
        const productdetail=detaildata[0]['product']
       // console.log(productdetail)
        setDetail(productdetail)
        setShowDetail(true)
    }
    
    //close showing box
    const closedetail=()=>{
         setShowDetail(false)
    }
    return (
        <>
        {
            showDetail ?
            <>
             <div className='product_detail'>
                  <button className='close_btn' onClick={closedetail}><AiOutlineClose/></button>
                  <div className='container'>
                    <div className='img_box'>
                        <img src={detail.imag} alt=''/>
                    </div>
                    <div className='info'>
                        <h4>#{detail.cat}</h4>
                        <h2>{detail.name}</h2>
                        <p>A Screen Love Everyone </p>
                        <h3>${detail.price}</h3>
                         <button onClick={()=>addtocart(detail)}>Add To Cart</button>
                    </div>
                  </div>
               </div>
            </>
            :null
        }
       
            <div className='shop'>
                <h2># shop</h2>
                <p>Home .shop</p>
                <div className='container'>
                    <div className='left_box'>
                        <div className='category'>
                            <div className='header'>
                                <h3>all category</h3>
                            </div>
                            <div className='box'>
                                <ul>
                                    <li onClick={()=>allcatefilter()}># All </li>
                                    <li onClick={()=>filter ('tv')}># tv</li>
                                    <li onClick={()=>filter ('laptop')}># laptop</li>
                                    <li onClick={()=>filter ('watch')}># watch</li>
                                    <li onClick={()=>filter ('speker')}># speker</li>
                                    <li onClick={()=>filter ('electronic')}># electronic</li>
                                    <li onClick={()=>filter ('headphone')}># headphone</li>
                                    <li onClick={()=>filter ('phone')}># phone</li>
                                </ul>
                            </div>

                        </div>
                        <div className='banner'>
                            <div className='img_box'>
                                <img src='image/ban1.jpg' alt='' />
                            </div>
                        </div>
                    </div>
                    <div className='right_box'>
                        <div className='banner'>
                            <div className='img_box'>
                                <img src='image/r1.png' alt=''></img>
                            </div>
                        </div>
                        <div className='product_box'>
                            <h2>Shop Product</h2>
                            <div className='product_container'>
                                {
                                    shop.map((curlElm) => {
                                        return (
                                            <>
                                                <div className='box'>
                                                    <div className='img_box'>
                                                        <img src={curlElm.imag} alt='' />
                                                        <div className='icon'>
                                                            <li><FaHeart /></li>
                                                            <li onClick={()=>detailpage(curlElm)}><IoEyeSharp /></li>
                                                        </div>
                                                    </div>
                                                    <div className='detail'>
                                                        <h3>{curlElm.Name}</h3>
                                                        <p>${curlElm.price}</p>
                                                        <button onClick={()=>addtocart(curlElm)}>Add To Cart</button>
                                                    </div>
                                                </div>
                                            </>
                                        )




                                    })
                                }

                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </>
    )
}

export default Shop