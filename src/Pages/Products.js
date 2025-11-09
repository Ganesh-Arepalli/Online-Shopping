import React, { useState } from 'react'
import Header from '../Helpers/Header'
import Footer from '../Helpers/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { addProduct, deleteProduct } from '../Redux/productsSlice'

const Products = () => {

    const itemsData = useSelector((state) => state.items.products)
    const dispatch = useDispatch()

    const [items, setItems] = useState({ id:'',productItem:''});
    const handleInputs = (event) =>{
        setItems({
            ...items,
            [event.target.name]:event.target.value
        })
    }

    const handleSubmit = (event) =>{
        event.preventDefault(); 
        const newData = {...items, id:Date.now() +""+ (Math.random())}
        dispatch(addProduct(newData))
        setItems({productItem:''})
    }
  return (
    <React.Fragment>
        <Header />
        <section className='container'>
            <div id='product_div' className='my-3'>
                <button type="button" className="btn btn-primary position-relative mt-3">Total Products
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{itemsData.length}</span>
                </button>
                <div className="card my-3" style={{width:"70%", margin:"0 auto"}}>
                    <div className="card-body">
                        <h5 className="card-title">Special title treatment</h5>
                        <form method='POST' onSubmit={handleSubmit}>
                            <input type='text' placeholder='Add Product' name='productItem' className='form-control my-3' value={items.productItem} onChange={handleInputs}></input>
                            <input type='submit' className='btn btn-success mb-3' value="Add Product"></input>
                        </form>
                        {
                            itemsData.length > 0 ? itemsData.map((item, index) =>
                            <div className='border py-2 ps-3 rounded-3 d-flex justify-content-between align-items-center my-3' key={index}>
                                {item.productItem}
                                <button className='btn btn-danger me-4' onClick={() => dispatch(deleteProduct(item.id))} >x</button>
                            </div>
                            ):<div>Items Not found</div>
                        }
                    </div>
                </div>
            </div>
        </section>
        <Footer />
    </React.Fragment>
  )
}

export default Products