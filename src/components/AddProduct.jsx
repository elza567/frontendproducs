import React from 'react'
import { useForm } from 'react-hook-form'
import {useNavigate} from 'react-router-dom'

const AddProduct = () => {
  const {register,handleSubmit,reset} =useForm()
  const navigate=useNavigate()

  const onSubmit =async(data)=>{
    console.log(data)
    const response =await fetch("http://localhost:3000/product",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(data)
    })
    if(!response.ok){
      throw new Error("Failed to add product")
    }
    alert('Product Added!')
    reset()
    navigate('/products')//goto Products page on client side

  }
  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-100'>
      <form className='bg-white p-6 rounded-lg shadow-md w-96 space-y-4' onSubmit={handleSubmit(onSubmit)}>
        <h2 className='text-xl font-semibold text-center'></h2>

        <input placeholder='Enter product Name'
        className='w-full border p-2 rounded'
        {...register("name")}
         />
         <input placeholder='Enter product Price'
        className='w-full border p-2 rounded'
        {...register("price")}
         />
         <input placeholder='Enter product Image'
        className='w-full border p-2 rounded'
        {...register("image")}
         />
         <textarea placeholder='Enter product Description'
        className='w-full border p-2 rounded h-24'
        {...register("description")}
         />

      <button className='w-full bg-indigo-800 hover:bg-indigo-700 text-white py-2 rounded'>Add Product</button>

      </form>
    </div>
  )
}

export default AddProduct