import React from 'react'
import './cart.css'
import { Link } from 'react-router-dom'
import { AiOutlineClose } from 'react-icons/ai'


function Cart({ cart,setCart }) {

  // Increment Quty in Cart Product
  const incqty =(product)=>{
    const exist=cart.find((x)=>
    {
      return x.id===product.id
  })
  setCart(cart.map((curlElm)=>
  {
    return curlElm.id===product.id ? {...exist,qty:exist.qty+1}:curlElm
  }
  ))
  }

    // DIncrement Quty in Cart Product
  const  decqty =(product)=>{
    const exist=cart.find((x)=>
    {
      return x.id===product.id
  })
  setCart(cart.map((curlElm)=>
  {
    return curlElm.id===product.id ? {...exist,qty:exist.qty-1}:curlElm
  }
  ))
  }

  // Removing cart Product
  const removeProduct =(product)=>
  {
    const exist=cart.find((x)=>
    {
      return x.id===product.id
    })
    if(exist.qty>0)
    {
      setCart(cart.filter((curlElm)=>
      {
        return curlElm.id !== product.id
      }))
    }
  }
  const total=cart.reduce((price,item)=>price+item.qty*item.price,0)
  return (
    <>
      <div className='cart'>
        <h3>#cart</h3>
        {
          cart.length === 0 &&
          <>
            <div className='empty_cart'>
              <h2>Your Shoping cart is empty</h2>
              <Link to='/shop' ><button>Shop Now</button></Link>

            </div>
          </>
        }
        <div className='container'>
          {
            cart.map((curlElm) => {
              return (
                <>
                  <div className='box'>
                    <div className='img_box'>
                      <img src={curlElm.imag} alt='' />
                    </div>
                    <div className='detail'>
                      <div className='info'>
                        <h4>{curlElm.cat}</h4>
                        <h3>{curlElm.Name}</h3>
                        <p>Price: ${curlElm.price}</p>
                        <p>Total: ${curlElm.price * curlElm.qty}</p>
                      </div>

                      <div className='quantity'>
                        <button onClick={()=>incqty(curlElm)}>+</button>
                        <input type='number' value={curlElm.qty}></input>
                        <button onClick={()=>decqty(curlElm)}>-</button>
                      </div>
                      <div className='icon'>
                        <li onClick={()=>removeProduct(curlElm)}><AiOutlineClose/></li>
                      </div>
                    </div>
                  </div>
                </>
              )
            })
          }
        </div>
        <div className='bottom'>
          {
            cart.length>0 &&
            <>
             <div className='Total'>
              <h4> Sub Total: ${total}</h4>
             </div>
             <button>checkOut</button>

          
            </>
          }
         
        </div>
      </div>
    </>
  )
}

export default Cart