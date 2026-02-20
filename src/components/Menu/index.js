import React from "react"
import MenuItem from "../MenuItem"

const Menu = (itemsProps) => {
  return (
    <div className="menu">
        <h1>{itemsProps.menuName} Menu</h1>
        <div className="menuItems">
          {itemsProps.menuItems.map((item) => (
            <MenuItem key = {item.itemId} {...item}/>
          ))}
        </div>
    </div>
  )
}

export default Menu
