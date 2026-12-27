import React from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {updateQuantity,removeItem} from './CartSlice';
export default function CartItem({onContinueShopping}){
 const items=useSelector(s=>s.cart.items),dispatch=useDispatch();
 const total=items.reduce((sum,item)=>sum+item.quantity*item.cost,0);
 return <main><h2>Your cart</h2>{!items.length&&<p>Your cart is empty.</p>}
 {items.map(({name,image,cost,quantity})=>{
 const change=delta=>dispatch(updateQuantity({name,quantity:quantity+delta}));
 return <article className="line" key={name}><img src={image} alt={name}/><div><h3>{name}</h3>${cost} each</div>
 <button aria-label={'Decrease '+name} onClick={()=>change(-1)}>−</button>{quantity}
 <button aria-label={'Increase '+name} onClick={()=>change(1)}>+</button>
 <strong>Subtotal: ${cost*quantity}</strong><button onClick={()=>dispatch(removeItem(name))}>Delete</button></article>
 })}
 <h3>Total: ${total}</h3><button onClick={onContinueShopping}>Continue Shopping</button> <button disabled={!items.length} onClick={()=>alert('Checkout coming soon!')}>Checkout</button></main>
}
