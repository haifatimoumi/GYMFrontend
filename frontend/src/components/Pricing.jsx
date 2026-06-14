import React from 'react'
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
const Pricing = () => {
  const pricing=[{
    imgUrl: "/pricing.jpg",
    title: "QUARTERLY",
    price: 400,
    length:3
  },
  {
    imgUrl: "/pricing.jpg",
    title: "HEAL_YEARLY",
    price: 750,
    length:6
  },
   {
    imgUrl: "/pricing.jpg",
    title: "YEARLY",
    price: 1400,
    length:12
  }
  
] 
  return (
   <section className='pricing'>
    <h1>HT FITNESS PLAN</h1>
    <div className="wrapper">
      {pricing.map((x,i)=>{
        return(
          <div className="card" key={x.title}>
            <img src={x.imgUrl} alt={x.title} />
            <div className="title">
              <h1>{x.title}</h1>
              <h1>PACKAGE</h1>
              <h3>{x.price}DT </h3>
              <p>For {x.length} Monthes</p>
            </div>
            <div className="description"> <p> <Check/> Equipement </p> <p> <Check/> All Day Free Training </p> <p> <Check/> Free Restroom </p> <p> <Check/> 24/7 Skilled support </p> <p> <Check/> 20 Days Freezing Option </p> <Link to={"/"}>Join Now</Link> </div>
          </div>
        )
      })}
    </div>
   </section>
  )
}

export default Pricing