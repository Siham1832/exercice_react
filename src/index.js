import React from "react";
import ReactDOM from 'react-dom/client'
import Car from "./Car";
import CarClass from "./CarClass";
// import PropsReact from "./Propsclas";
const root=ReactDOM.createRoot(document.getElementById("root"));

    const voitures=[
        {marque:'toyota',modele:'15',prix:'120000dh',categorie:'SUV'},
         {marque:'firari',modele:'2025',prix:'130000dh',categorie:'BWM'},
          {marque:'dacie',modele:'2024',prix:'140000dh',categorie:'Citadine'},
    ]
    const categories=['SUV','citadine','Sport','BWM']
    root.render(
        <>
           <Car nom='voiture' listV={voitures} categorie={categories}/>
        <CarClass nom='voiture' listV={voitures[1]} categorie={categories}>OUR VOITURE</CarClass>
        </>
    )
