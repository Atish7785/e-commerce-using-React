import React, { useEffect, useState } from 'react'
import './home.css'
import { Link } from 'react-router-dom'
import Homeproduct from './home_product'
import { IoEyeSharp } from "react-icons/io5";
import { FaHeart } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";
import { FaFacebookF, FaTwitter, FaInstagramSquare, FaYoutube } from "react-icons/fa";

function Home({addtocart}) {
  //Product category
  const [newProduct, setNewProduct] = useState([])
   const [featuredProduct, setFeaturedProduct] = useState([])
    const [topProduct, setTopProduct] = useState([])
  //Trending Product
  const [trendingProduct, setTrendingProduct] = useState(Homeproduct)
  //filter of trending product
  const filtercate = (x) => {
    const filterproduct = Homeproduct.filter((curElm) => {
      return curElm.type === x
    })
    setTrendingProduct(filterproduct)
  }
  //All Trending Product
  const allTrendingProduct = () => {
    setTrendingProduct(Homeproduct)
  }
  //Product type
  useEffect(() => {
    productcategory()
  },[])
  const productcategory = () => {
    //new Product
    const newcategory = Homeproduct.filter((x) => {
      return x.type === 'new'
    })
    setNewProduct(newcategory)
    //featured Product
    const featuredcategory=Homeproduct.filter((x)=>{
      return x.type==='featured'
    })
    setFeaturedProduct(featuredcategory)
    //top product
     const topcategory=Homeproduct.filter((x)=>{
      return x.type==='top'
     })
    setTopProduct(topcategory)
  }
  return (
    <>
      <div className='home'>
        <div className='top_banner'>
          <div className='contant'>
            <h3>silver aluminum</h3>
            <h2>Apple Watch</h2>
            <p>30% of at your first order</p>
            <Link to='/shop' className='link'>Shop Now</Link>
          </div>
        </div>
        <div className='trending'>
          <div className='container'>
            <div className='left_box'>
              <div className='header'>
                <div className='heading'>
                  <h2 onClick={() => allTrendingProduct()}>Trending Product</h2>
                </div>
                <div className='cate'>
                  <h3 onClick={() => filtercate('new')}>New</h3>
                  <h3 onClick={() => filtercate('featured')}>Featured</h3>
                  <h3 onClick={() => filtercate('top')}>top selling</h3>
                </div>
              </div>
              <div className='products'>
                <div className='container'>
                  {
                    trendingProduct.map((cturElim) => {
                      return (
                        <>
                          <div className='box'>
                            <div className='img_box'>
                              <img src={cturElim.imag} alt='' />
                              <div className='icon'>
                                <div className='icon_box'>
                                  <IoEyeSharp />
                                </div>
                                <div className='icon_box'>
                                  <FaHeart />
                                </div>
                              </div>
                            </div>
                            <div className='info'>
                              <h3>{cturElim.Name}</h3>
                              <p>${cturElim.price}</p>
                              <button className='btn'onClick={()=>addtocart(cturElim)}>Add to Cart</button>
                            </div>
                          </div>
                        </>
                      )
                    })
                  }
                </div>
                <button>Shop More</button>
              </div>
            </div>
            <div className='right_box'>
              <div className='right_container'>
                <div className='testimonial'>
                  <div className='head'>
                    <h3>our testimonial</h3>
                  </div>
                  <div className='detail'>
                    <div className='img_box'>
                      <img src='image/t1.jpg' alt='' />
                    </div>
                    <div className='info'>
                      <h3>stephan robot</h3>
                      <h4>web designer</h4>
                      <p>The website is easy to use and the prices are reasonable. Good shopping experience.</p>
                    </div>
                  </div>
                </div>
                <div className='newsletter'>
                  <div className='head'>
                    <h3>newsletter</h3>
                  </div>
                  <div className='form'>
                    <p>join our malling list </p>
                    <input type='email' placeholder='E-mail' autoComplete='off' />
                    <button className='b-tn'>Subscribe</button>
                    <div className='icon_box'>
                      <div className='icon'>
                        <FaFacebookF />
                      </div>
                      <div className='icon'>
                        <FaTwitter />
                      </div>
                      <div className='icon'>
                        <FaInstagramSquare />
                      </div>
                      <div className='icon'>
                        <FaYoutube />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='banners'>
          <div className='container'>
            <div className='left_box'>
              <div className='box'>
                <img style={{ width: '200px', borderRadius: '5px' }} src='image/wireless.png' alt='' />


              </div>
              <div className='box'>
                <img style={{ width: '200px', borderRadius: '5px' }} src='image/Banner1.png' alt='' />


              </div>
            </div>
            <div className='right_box'>
              <div className='top'>
                <img style={{ width: '496px' }} src='image/banner2.jpeg' alt='' />
                <img style={{ width: '350px' }} src='/image/banner3.png' alt='' />
              </div>
              <div className='bottom'>
                <img src='image/banner5.png' alt='' />
              </div>
            </div>
          </div>
        </div>
        <div className='product_type'>
          <div className='container'>
            <div className='box'>
              <div className='header'>
                <h2>New Product</h2>
              </div>
              {
               newProduct.map((curElm) => {
                  return (
                    <>
                      <div className='productbox'>
                         <div className='img-box'>
                          <img src={curElm.imag} alt=''></img>
                         </div>
                         <div className='detail'>
                          <h3>{curElm.Name}</h3>
                          <p>${curElm.price}</p>
                          <div className='icon'>
                            <button><IoEyeSharp /></button>
                             <button><FaHeart /></button>
                              <button onClick={()=>addtocart(curElm)}><IoCartOutline /></button>
                          </div>
                         </div>
                      </div>
                    </>
                  )
                })
              }

            </div>
             <div className='box'>
              <div className='header'>
                <h2>Featured Product</h2>
              </div>
              {
                featuredProduct.map((curElm) => {
                  return (
                    <>
                      <div className='productbox'>
                         <div className='img-box'>
                          <img src={curElm.imag} alt=''></img>
                         </div>
                         <div className='detail'>
                          <h3>{curElm.Name}</h3>
                          <p>${curElm.price}</p>
                          <div className='icon'>
                            <button><IoEyeSharp /></button>
                             <button><FaHeart /></button>
                              <button onClick={()=>addtocart(curElm)}><IoCartOutline /></button>
                          </div>
                         </div>
                      </div>
                    </>
                  )
                })
              }

            </div>
             <div className='box'>
              <div className='header'>
                <h2>Top Product</h2>
              </div>
              {
                topProduct.map((curElm) => {
                  return (
                    <>
                      <div className='productbox'>
                         <div className='img-box'>
                          <img src={curElm.imag} alt=''></img>
                         </div>
                         <div className='detail'>
                          <h3>{curElm.Name}</h3>
                          <p>${curElm.price}</p>
                          <div className='icon'>
                            <button><IoEyeSharp /></button>
                             <button><FaHeart /></button>
                              <button onClick={()=>addtocart(curElm)}><IoCartOutline /></button>
                          </div>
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
    </>
  )
}

export default Home 