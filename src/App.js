import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Careers from './Pages/Careers';
import Services from './Pages/Services';
import Contact from './Pages/Contact';
import Settings from './Pages/Settings';
import Counter from './Pages/Counter';
import Posts from './Pages/Posts';
import Products from './Pages/Products';
import ProductsOne from './Pages/ProductsOne';
import Cart from './Pages/Cart';
import PageNotFound from './Pages/PageNotFound';
import { ToastContainer, toast } from 'react-toastify';

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/careers' element={<Careers />}></Route>
        <Route path='/services' element={<Services />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/settings' element={<Settings />}></Route>
        <Route path='/counter' element={<Counter />}></Route>
        <Route path='/posts' element={<Posts />}></Route>
        <Route path='/products' element={<Products />}></Route>
        <Route path='/productsOne' element={<ProductsOne />}></Route>
        <Route path='/cart' element={<Cart />}></Route>
        <Route path='*' element={<PageNotFound />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
