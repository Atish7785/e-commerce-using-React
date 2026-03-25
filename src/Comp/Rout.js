import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './Home'
import Shop from './Shop'
import Cart from './Cart'
import Contact from './Contact'
function Rout({shop,filter,allcatefilter,addtocart,cart,setCart}) {
  return (
   <>
   <Routes>
    <Route path='/' element={<Home addtocart={addtocart}></Home>}></Route>
    <Route path='/cart' element={<Cart cart={cart} setCart={setCart}/>}/>

    <Route path='/shop' element={<Shop shop={shop} filter={filter} allcatefilter={allcatefilter} addtocart={addtocart}/>}></Route>
    <Route path='/contact' element={<Contact/>}></Route>
   </Routes>
   </>
  )
}

export default Rout