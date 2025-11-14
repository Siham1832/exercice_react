import React from "react";
export default  class CarClass extends React.Component{
  constructor(props){
    super(props);
    this.state={
      selectedCategory:"",
    };
  }
  changeSelected = (event)=>{
    this.setState({selectedCategory: event.target.value})
  }
  render(){
    const voiture = this.props.listV
    const categorie = this.props.categorie
    return(
      <>
        <label>Catégorie:</label>
        <select 
        id="categorie"
        value={this.state.selectedCategory}
        onChange={this.changeSelected}
        >
            <option value="">-- Choisir une catégorie --</option>
            {categorie.map((cat,index)=>(
              <option value={cat} key={index}>{cat}</option>

            ))}
      </select>
      {this.state.selectedCategory === "Sport"?(
        <h1>{this.props.children}</h1>
      ):(
        <>
         <h1>{voiture.marque}</h1>
        <h1>{voiture.prix}</h1>
        <h1>{voiture.modele}</h1>
        </>
      )}
      </>
    )
    
  }
}