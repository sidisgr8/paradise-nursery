import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {configureStore} from '@reduxjs/toolkit';
import {Provider,useSelector} from 'react-redux';
import cart from './CartSlice';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import CartItem from './CartItem';
import './App.css';
const store=configureStore({reducer:{cart}});
function App(){
 const [page,setPage]=useState('home');
 const count=useSelector(state=>state.cart.items.reduce((sum,i)=>sum+i.quantity,0));
 function go(view){setPage(view);window.scrollTo(0,0)}
 if(page==='home')return <main className="landing"><section><small>INDOOR PLANTS / EST. 2026</small><h1>Paradise<br/>Nursery</h1><p>Find a little green for every room.</p><button onClick={()=>go('shop')}>Get Started</button></section><AboutUs/></main>;
 return <><header><button onClick={()=>go('home')}>Paradise Nursery</button><button onClick={()=>go('shop')}>Plants</button><button aria-label={'Cart, '+count+' items'} onClick={()=>go('cart')}>🛒 Cart ({count})</button></header>
 {page==='shop'?<ProductList/>:<CartItem onContinueShopping={()=>go('shop')}/>}</>
}
createRoot(document.getElementById('root')).render(<Provider store={store}><App/></Provider>);
