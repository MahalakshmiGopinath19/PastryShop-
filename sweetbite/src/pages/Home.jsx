import React from "react";
import "../App.css";
const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="Bakery-Girl">
          <img src = "\Images\bakery-girl.jpg" alt = "Pastry Girl"/>
        <center>
          <p><strong>“Bakes & Bliss”</strong></p>
        </center>
        </div>
        <div className="hero-content">
        <center>
          <h2>❝ Delicious Homemade Pastries🧁🍩🍪...❞</h2>
          <p><i>Made with love & the finest ingredients</i></p><br></br>
          <a href="/menu" className="btn">View Menu</a>
        </center>
        </div>
      </section>
      <section className="bestsellers">
        <h3>Our Bestsellers</h3>
        <div className="card-container">
          <div className="card">
            <img src="/Images/Chocolate_Cupcake.png" alt="Cupcake" />
            <h4>Chocolate Cupcake</h4>
            <p><strong>Rich, moist and topped with creamy frosting.</strong></p>
          </div>
          <div className="card">
            <img src="/Images/Donuts_with_chocolate_glaze.jpg" alt="Donuts" />
            <h4>Chocolate Glazed Donuts</h4>
            <p><strong>Soft donuts coated with a Chocolate glaze.</strong></p>
          </div>
          <div className="card">
            <img src="/Images/Strawberry_Tart.jpg" alt="Tart" />
            <h4>Strawberry Tart</h4>
            <p><strong>Crispy tart filled with sweet strawberry cream.</strong></p>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
