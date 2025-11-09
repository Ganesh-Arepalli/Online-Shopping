import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Header = () => {
    const cartItems = useSelector((state) => state.cart.cartItems)
    var sum = 0;
    for(let item of cartItems){
        sum = sum + item.quantity
    }
  return (
    <div>
        <nav className="navbar navbar-expand-lg" style={{backgroundColor:"aqua"}}>
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">Navbar</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link border rounded-5 mx-2 active head" aria-current="page" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link border rounded-5 mx-2 p-2 head" to="/about">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link border rounded-5 mx-2 p-2 head" to="/careers">Careers</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link border rounded-5 mx-2 p-2 head" to="/services">Services</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link border rounded-5 mx-2 p-2 head" to="/contact">Contact</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link border rounded-5 mx-2 p-2 head" to="/settings">Settings</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link border rounded-5 mx-2 p-2 head" to="/counter">Counter</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link border rounded-5 mx-2 p-2 head" to="/posts">Posts</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link border rounded-5 mx-2 p-2 head" to="/products">Products</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link border rounded-5 mx-2 p-2 head" to="/productsOne">ProductsOne</Link>
                        </li>
                    </ul>
                    <section className="d-flex">
                        <Link to="/cart" className='btn btn-primary mx-2'>Cart({sum})</Link>
                        <button className="btn btn-primary mx-2" type="submit">Login</button>
                        <button className="btn btn-success" type="submit">Register</button>
                    </section>
                </div>
            </div>
        </nav>
    </div>
  )
}

export default Header