import React from 'react';


const menuData = [
  {
    category: "Drinks",
    icon: "☕",
    items: [
      { name: "Espresso", price: "$2.50" },
      { name: "Cappuccino", price: "$3.50" },
      { name: "Latte", price: "$4.00" },
      { name: "Iced Coffee", price: "$3.00" },
    ],
  },
  {
    category: "Breakfast",
    icon: "🥐",
    items: [
      { name: "Croissant", price: "$2.00" },
      { name: "Avocado Toast", price: "$5.50" },
      { name: "Pancakes", price: "$6.00" },
      { name: "Omelette", price: "$5.00" },
    ],
  },
  {
    category: "Lunch",
    icon: "🍔",
    items: [
      { name: "Cheeseburger", price: "$8.50" },
      { name: "Chicken Wrap", price: "$7.00" },
      { name: "Caesar Salad", price: "$6.50" },
      { name: "Margherita Pizza", price: "$9.00" },
    ],
  },
  {
    category: "Desserts",
    icon: "🍰",
    items: [
      { name: "Chocolate Cake", price: "$4.50" },
      { name: "Cheesecake", price: "$4.00" },
      { name: "Ice Cream", price: "$3.50" },
    ],
  },
];

const Menu = () => {
  return (
    <div className="menu-container">
      <h1 className="menu-title">Our Menu</h1>
      {menuData.map((section, idx) => (
        <div key={idx} className="menu-section">
          <h2 className="menu-category">
            <span className="menu-icon">{section.icon}</span> {section.category}
          </h2>
          <ul className="menu-items">
            {section.items.map((item, i) => (
              <li key={i} className="menu-item">
                <span className="item-name">{item.name}</span>
                <span className="item-price">{item.price}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Menu;
