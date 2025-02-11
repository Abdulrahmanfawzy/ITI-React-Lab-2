import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'

export default function ProductDetails() {
    const {id} = useParams();
    const [product , setProduct] = useState({});
    

    useEffect(()=>{
        getSingleProduct();
    },[])


    async function getSingleProduct(){
        try{
            const {data} = await axios.get(`https://fakestoreapi.com/products/${id}`)
            setProduct(data);
        }
        catch(err){
            console.log(err);
            
        }
    }
    
  return (
    <>
         <div className='row align-items-center my-5'>
            <div className="col-md-6">
                <img className='w-100' src={product.image} alt={product.title} />
            </div>
            <div className="col-md-6">
                <h3 className='my-2'>{product.title}</h3>
                <h2>${product.price}🔥</h2>
                <section className='my-3'>{product.description}</section>
                <section>category: <strong>{product.category}</strong></section>
                <div className="my-4">
                    <button className='btn w-50 btn-success'>
                        <NavLink className="text-white text-decoration-none" to={`/cart/${product.id}`}>Cart</NavLink>
                    </button>
                </div>
            </div>
        </div>
    </>
  )
}
