import React from "react"

const MenuItem = (props) => {
return(
       <div className = "menu-item" id={"menu-item-" + props.itemId}>
          <span>${props.itemPrice}</span>
          <h2>{props.itemName}</h2>
          <p>{props.itemDescription}</p>
          <button>Add to Cart</button>
       </div>
);
}

export default MenuItem;