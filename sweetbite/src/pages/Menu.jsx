import React from "react";
import "../App.css";
const Menu = () => {
  const items = [
    { name: "Chocolate Cupcake", price: "₹70", img: "/Images/Chocolate_Cupcake.png" },
    { name: "Red Velvet Cake", price: "₹599", img: "/Images/Red_Velvet_Cake.webp" },
    { name: "Blueberry Muffin", price: "₹90", img: "/Images/Blueberry_Muffin.jpg" },
    { name: "Chocolate Puff", price: "₹120", img: "/Images/Chocolate_Puff.jpg" },
    { name: "Chocolate Donut", price: "₹70", img: "/Images/Chocolate_Donuts.webp" },
    { name: "Chocolate Mousse", price: "₹179", img: "/Images/Easy-Chocolate-Mousse-Baker-by-Nature-12636.jpg" },
    { name: "IceCream", price: "₹70", img: "/Images/icecream.webp" },
    { name: "Sugary Cake", price: "₹689", img: "/Images/sugary_cake.avif" },
    { name: "Cheesy Walnut Puff", price: "₹90", img: "/Images/cheesy_spinach.jpeg" },
    { name: "Banana Split Dessert", price: "₹179", img: "/Images/PuffedPastryBananaSplitDessert.jpg" },
    { name: "Choco Truffle", price: "₹90", img: "/Images/choco_truffle.jpg" },
    { name: "Mille Feuille", price: "₹120", img: "/Images/Mille-Fuille-FT-Recipe1024-a3229fbcdc8e4a1983c5fa4487ce344c.jpeg" },
    { name: "Chocolate Croissant", price: "₹90", img: "/Images/Easy-Chocolate-Croissant-Recipe-2-1200.jpg" },
    { name: "Strawberry Cake", price: "₹110", img: "/Images/IMG_8113_web-410x615.jpg" },
    { name: "Banana Cake", price: "₹50", img: "/Images/30-Pastry-Recipes-for-Bakery-Worthy-Treats-at-Home_FBBZ24_4876_DR_05_10_06b_FT.jpg" },
    { name: "Apple Pies", price: "₹220", img: "/Images/latticed-crimped-fluted-apple-pies.jpg" },
    { name: "Mille Feuille", price: "₹120", img: "/Images/Mille-Fuille-FT-Recipe1024-a3229fbcdc8e4a1983c5fa4487ce344c.jpeg" },
    { name: "Chocolate Glazed Donuts", price: "₹70", img: "/Images/Donuts_with_chocolate_glaze.jpg" },
    { name: "Strawberry Tart", price: "₹399", img: "/Images/Strawberry_Tart.jpg" },
    { name: "Double-Choco Cookies", price: "₹100", img: "/Images/Double Chocolate Cookies.jpeg" },
  ];
  return (
    <section className="menu">
      <h3>Our Menu</h3>
      <div className="menu-grid">
        {items.map((item, i) => (
          <div key={i} className="menu-card">
            <img src={item.img} alt={item.name} />
            <h4>{item.name}</h4>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Menu;
