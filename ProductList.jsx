import React from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {addItem} from './CartSlice';
const collections=[
 ['Low light',[['Snake Plant',18,'Let the soil dry between waterings.'],['ZZ Plant',24,'Glossy foliage for shaded corners.'],['Pothos',14,'Trail its vines over a shelf.'],['Cast Iron Plant',27,'Keep away from harsh sunlight.'],['Peace Lily',20,'Keep its soil lightly moist.'],['Parlor Palm',28,'Enjoys filtered light and humidity.']]],
 ['Sun lovers',[['Aloe Vera',15,'Give it a bright window.'],['Jade Plant',16,'Use gritty, free-draining soil.'],['Echeveria',12,'Water at the roots.'],['Haworthia',13,'Compact rosettes for a desk.'],['Burro’s Tail',21,'Let its stems cascade.'],['Ponytail Palm',29,'Stores water in its trunk.']]],
 ['Kitchen herbs',[['Basil',8,'Pinch the tips for bushy growth.'],['Mint',9,'Grow in its own pot.'],['Rosemary',12,'Choose a sunny spot.'],['Thyme',8,'Allow soil to dry slightly.'],['Sage',10,'Prefers warmth and drainage.'],['Oregano',9,'Harvest sprigs regularly.']]]
];
function illustration(i){
 const leaves=Array.from({length:9},(_,k)=>{
 const x=40+(i*17+k*31)%160,y=18+(k*29+i*11)%79;
 return '<path d="M120 142 Q'+x+' 97 '+x+' '+y+'" fill="none" stroke="#366145" stroke-width="2"/><ellipse cx="'+x+'" cy="'+y+'" rx="'+(7+i%10)+'" ry="'+(16+i%6)+'" fill="hsl('+(95+i*4)+',35%,'+(24+5*k)+'%)" transform="rotate('+(x-120)+' '+x+' '+y+')"/>';
 }).join('');
 return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200">'+leaves+'<path fill="#b86442" d="M84 128h72l-12 58H96z"/><path fill="#d78960" d="M80 124h80v12H80z"/></svg>');
}
export default function ProductList(){
 const dispatch=useDispatch(),items=useSelector(s=>s.cart.items);
 return <main>{collections.map(([category,plants],i)=><section key={category}><h2>{category}</h2><div className="grid">{plants.map(([name,cost,description],j)=>{
 const image=illustration(i*6+j),added=items.some(item=>item.name===name);
 return <article key={name}><img src={image} alt={name}/><h3>{name}</h3><strong>${cost}</strong><p>{description}</p>
 <button disabled={added} onClick={()=>dispatch(addItem({name,cost,image,description}))}>{added?'Added to Cart':'Add to Cart'}</button></article>
 })}</div></section>)}</main>
}
