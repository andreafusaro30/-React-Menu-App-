import React from "react"
import Menu from "../Menu"

const MenuApp = (itemsProps) => {
  return (
    <div className="App">
        {itemsProps.data.map((menu)=> (
      <Menu
      key={menu.menuName}
      menuName = {menu.menuName}
      menuItems = {menu.menuItems}
      />
    ))}
    </div>
  )
}

export default MenuApp