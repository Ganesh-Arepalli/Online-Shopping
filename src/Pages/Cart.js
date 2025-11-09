import React from 'react'
import Header from '../Helpers/Header'
import Footer from '../Helpers/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { decreamentItems, deleteAll, increamentItems, removeItems } from '../Redux/cartSlice'

const Cart = () => {
    const cartItems = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();
    console.log(cartItems)

    const totalAmount = cartItems.reduce((start,item) => {
        return start += item.price*item.quantity
    },0)
  return (
    <React.Fragment>
        <Header />
        <div className='container d-flex justify-content-between my-2'>
            <h2>Cart Items :</h2>
        </div>
        {
            cartItems.length > 0 ? <div className='container'>
                <table className='table table-bordered table-hover'>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Title</th>
                            <th>Quantity</th>
                            <th>Unit Price</th>
                            <th>Total Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            cartItems.map((item,index) => <tr key={index}>
                                <td>{item.id}</td>
                                <td>
                                    <img className='p-1' src={item.image} height='40' width='40'></img>
                                    {item.title}
                                </td>
                                <td>
                                    <button className='btn  btn-danger me-2' onClick={() => dispatch(decreamentItems(item))}>-</button>
                                    {item.quantity}
                                    <button className='btn  btn-success ms-2' onClick={() => dispatch(increamentItems(item))}>+</button>
                                </td>
                                <td>Rs. {item.price}</td>
                                <td>Rs. {(item.quantity * item.price).toFixed(2)}</td>
                                <td>
                                    <button className='btn btn-sm btn-danger' onClick={() => dispatch(removeItems(item))}>remove</button>
                                </td>
                            </tr>)
                        }
                    </tbody>
                    <tfoot>
                        <tr>
                            <td style={{textAlign: "right"}} colSpan={5}><h4>Grand Total : Rs. {totalAmount.toFixed(2)}</h4></td>
                            <td>
                                <button className="btn btn-sm btn-success">Proced to Checkout</button>
                            </td>
                        </tr>
                    </tfoot>
                </table>
                <div><button className='btn btn-sm btn-danger mb-3' onClick={() => dispatch(deleteAll())}>Delete All Items</button></div>
            </div>:<p className='container'>No Cart Items Found</p>
        }
        <Footer />
    </React.Fragment>
  )
}

export default Cart