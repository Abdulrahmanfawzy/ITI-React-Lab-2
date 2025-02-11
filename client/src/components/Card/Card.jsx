import React from 'react';
import styles from "./card.module.css";
import { NavLink } from 'react-router-dom';

export default function Card({product}) {
  return (
    <div className='col-md-3 text-center mb-2'>
        <div className="card p-2">
            <img className={`mb-3 ${styles.productImg}`} src={product.image} alt={product.title.split(" ").slice(0,2).join(" ")} />
            <h5 className='mb-0'>{product.title.split(" ").slice(0,3).join(" ")}</h5>
            <section>category: <strong>{product.category}</strong></section>
            <h5 className='text-secondary'>price: <strong className='text-dark'>${product.price}</strong></h5>
            <div className="d-flex justify-content-center gap-2 my-2">
                <button className='btn w-50 btn-success'>
                    <NavLink className="text-white text-decoration-none" to={`/cart/${product.id}`}>Cart</NavLink>
                </button>
                <button className='btn w-50 btn-outline-secondary'>
                    <NavLink className="text-dark text-decoration-none" to={`/details/${product.id}`}>View</NavLink>
                </button>
            </div>
        </div>
    </div>
  )
}
