import React,{useEffect,useMemo,useState} from 'react';
export default function App(){
const [items,setItems]=useState(()=>JSON.parse(localStorage.getItem('tx')||'[]'));
const [text,setText]=useState('');const [amt,setAmt]=useState('');
useEffect(()=>localStorage.setItem('tx',JSON.stringify(items)),[items]);
const income=useMemo(()=>items.filter(i=>i.amount>0).reduce((a,b)=>a+b.amount,0),[items]);
const expense=useMemo(()=>items.filter(i=>i.amount<0).reduce((a,b)=>a+b.amount,0),[items]);
return <div className="wrap">
<h1>Smart Expense Tracker</h1>
<div className='card'>
<input placeholder='Description' value={text} onChange={e=>setText(e.target.value)}/>
<input type='number' placeholder='Amount (+income,-expense)' value={amt} onChange={e=>setAmt(e.target.value)}/>
<button onClick={()=>{
 if(!text||!amt)return;
 setItems([{id:Date.now(),text,amount:Number(amt)},...items]);setText('');setAmt('');
}}>Add</button>
</div>
<div className='card'><b>Income:</b> ₹{income} &nbsp; <b>Expense:</b> ₹{Math.abs(expense)} &nbsp; <b>Balance:</b> ₹{income+expense}</div>
<div className='card'><h3>Transactions</h3>
{items.length===0?'No transactions':items.map(i=><div key={i.id} style={{display:'flex',justifyContent:'space-between',padding:'6px 0',borderBottom:'1px solid #ddd'}}>
<span>{i.text}</span><span>{i.amount}</span><button onClick={()=>setItems(items.filter(x=>x.id!==i.id))}>Delete</button></div>)}
</div></div>
}