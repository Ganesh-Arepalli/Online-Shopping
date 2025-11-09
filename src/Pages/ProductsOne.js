import React, { useEffect } from 'react'
import Header from '../Helpers/Header'
import Footer from '../Helpers/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../Redux/productsOneSlice'
import { addToCart } from '../Redux/cartSlice'

const ProductsOne = () => {
    
    const data = useSelector((state) => (state.materials))
    const dispatch = useDispatch()
    useEffect(() =>{
      if(data.status === 'idle' ){
        dispatch(fetchProducts())
      }
    }, [dispatch, data.status])
  return (
    <React.Fragment>
        <Header />
        <section className='container py-3'>
          <div className='row justify-content-center'>
            <h4>Products</h4>
            {
              data.status === "loading" && <p>loading...</p>
            }
            {
              data.products.length > 0 ?
                  data.products.map((item,index) => <div className='col-md-3 m-3 border p-5 rounded-3' style={{backgroundColor:'#fff3ff'}} key={index}>
                    <figure style={{height:"360px",width:"250px", backgroundColor:"#ffffff",padding:"10px", borderRadius:"8px"}} >
                      <img height="250" width="200" src={item.image} alt={item.title}></img>
                      <figcaption>{item.title}</figcaption>
                    </figure>
                    <h4><i className="fa fa-inr" aria-hidden="true"></i>{item.price}</h4>
                    <button className='btn btn-primary' onClick={() => dispatch(addToCart(item))}>Add to Cart</button>
                  </div>)
              :null
            }
          </div>
        </section>
        <Footer />
    </React.Fragment>
  )
}

export default ProductsOne