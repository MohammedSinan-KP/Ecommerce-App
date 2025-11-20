import React, { useState, useEffect } from 'react'
import './Home.css'
import { getProducts } from '../../ApiService/Api'   // ✅ fixed import
import { Link } from 'react-router-dom'

function Home() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts()   // ✅ call correct function
        setProducts(Array.isArray(data) ? data : data.products || [])
      } catch (error) {
        console.error("Error fetching products:", error)
      }
    }

    fetchProducts()
  }, [])

  return (
    <div className='product-grid'>
      {products.map((product) => (
        <div className='product' key={product.id}>
          <img src={product.image} alt={product.title} />
          <h2>{product.title}</h2>
          <p>
            <span className='price'>${product.price}</span>
          </p>
          <Link to={`/product/${product.id}`}>   
            <button>Product Details</button>
          </Link>
        </div>
      ))}
    </div>
  )
}

export default Home
