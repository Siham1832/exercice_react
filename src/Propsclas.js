import React from "react";

export default class PropsReact extends React.Component {
  render() {
    const { nom, clas, age } = this.props.stagaires;

    return (
      <>
        {nom === "siham" ? (
          <h1>is siham</h1>
        ) : clas === "devofw201" ? (
          <h1>is devofw201 {nom}</h1>
        ) : (
          <>
            <h1>Hello {nom}</h1>
            <h3>Classe: {clas}</h3>
            <h1>Age: {age}</h1>
          </>
        )}
      </>
    );
  }
}
