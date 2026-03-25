import React, { useState } from 'react'
import './contact.css'
function Contact() {
    const[user,setUser]=useState(
        {
            Name:'',email:'',subject:'',Messager:''
        }
    )
    let values, names
    const data=(e)=>{
        values=e.target.value
        names=e.target.name
        setUser({...user,[names]:values})
    }
    const send=async(e)=>{
        const {Name,email,subject,Messager}=user
        e.preventDefault()
        const option={
            method:'POST',
            headers:{
                "Content-Type":"aplication/json"
            },
            body: JSON.stringify({
                Name,email,subject,Messager
            })
        }
        const send= await fetch('https://react-ecommerce-contact-6b575-default-rtdb.firebaseio.com/Message.json',option

        )
        if(send){
            alert("Message Sent")
        }
        else{
            alert("Error Occured Message Sent faild")
        }
    }
  return (
   <>
   <div className='contact'>
    <div className='container'>
        <div className='form'>
            <h2>#Contact us</h2>
            <form method='POST'>
                <div className='box'>
                    <div className='lable'>
                        <h4>Name</h4>
                    </div>
                    <div className='input'>
                        <input type='text' placeholder='Name' value={user.Name} name='Name'onChange={data} ></input>
                    </div>
                </div>
                <div className='box'>
                    <div className='lable'>
                        <h4>E-mail</h4>
                    </div>
                    <div className='input'>
                        <input type='email' placeholder='enter your main' value={user.email} name='email' onChange={data}></input>
                    </div>
                </div>
                  <div className='box'>
                    <div className='lable'>
                        <h4>Subject</h4>
                    </div>
                    <div className='input'>
                        <input type='text' placeholder='Subject' value={user.subject} name='Subject'onChange={data}></input>
                    </div>
                </div>
                <div className='box'>
                    <div className='lable'>
                        <h4>Message</h4>
                    </div>
                    <div className='input'>
                        <textarea placeholder='Message !' value={user.Messager} name='Messager' onChange={data} ></textarea>
                    </div>
                </div>
                <button type='submit'onClick={send} >Send</button>
            </form>
        </div>
    </div>
   </div>
   </>
  )
}  

export default Contact