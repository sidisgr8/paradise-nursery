import {createSlice} from '@reduxjs/toolkit';
const cartSlice=createSlice({
 name:'cart',initialState:{items:[]},
 reducers:{
 addItem(state,{payload:plant}){
 const item=state.items.find(i=>i.name===plant.name);
 if(item)item.quantity++;else state.items.push({...plant,quantity:1});
 },
 removeItem(state,{payload:name}){state.items=state.items.filter(i=>i.name!==name)},
 updateQuantity(state,{payload:{name,quantity}}){
 const item=state.items.find(i=>i.name===name);
 if(!item||!Number.isInteger(quantity))return;
 if(quantity>0)item.quantity=quantity;else state.items=state.items.filter(i=>i.name!==name);
 }
 }});
export const {addItem,removeItem,updateQuantity}=cartSlice.actions;
export default cartSlice.reducer;
