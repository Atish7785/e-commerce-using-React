import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './Comp/Nav'
import Rout from './Comp/Rout';
import Footer from './Comp/footer';
import Homeproduct from './Comp/home_product';


function App() {
  // Add To Cart
  const[cart , setCart]=useState([])
  //Shop Search filter 
  const [search, setSearch] = useState('')
  //Shop product
  const [shop, setShop] = useState(Homeproduct)
  //shop category filter
  const filter = (x) => {
    const catefilter = Homeproduct.filter((product) => {
      return product.cat === x
    })
    setShop(catefilter)
  }
  const allcatefilter = () => {
    setShop(Homeproduct)
  }

  //Shop Search filter 
  
  const searchlength = (search || []).length === 0
  const searchproduct = () => {
    if (searchlength) {
      alert("Please Search Something !")
      setShop(Homeproduct)
    } else {
      
        const searchfilter = Homeproduct.filter((x) => {
          return x.cat === search
        })
        setShop(searchfilter)
      
    }
  }
  //Add To Cart
  const addtocart=(product)=>
  {
    const exist=cart.find((x)=>{
      return  x.id===product.id
    })
    if(exist)
    {
      alert("This product is allerady added in cart")
    }
    else{
      setCart([...cart, {...product, qty:1}])
      alert("Add To cart")
    }
  
  
  }
   console.log(cart)

  return (
    <BrowserRouter>
      <Nav search={search} setSearch={setSearch} searchproduct={searchproduct} />
      <Rout setCart={setCart} cart={cart} shop={shop} filter={filter} allcatefilter={allcatefilter} addtocart={addtocart} />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
