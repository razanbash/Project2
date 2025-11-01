import React, { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [dolls, setDolls] = useState([
    { id: 1, name: "Sophie", description: "A beautiful handmade doll with intricate details.", price: 60, img: "https://i.pinimg.com/736x/e2/29/5e/e2295e6b7940503914ab620eb48a4d4c.jpg" },
    { id: 2, name: "Emma", description: "A charming doll that captures the heart.", price: 52, img: "https://i.pinimg.com/736x/00/1d/47/001d47285fd92d8ee18131472e92bfb0.jpg" },
    { id: 3, name: "Luna", description: "A lovely doll perfect for children and collectors.", price: 55, img: "https://i.pinimg.com/736x/fb/04/0b/fb040b68f6a6114b7d039d82cb2e0f82.jpg" },
    { id: 4, name: "Bella", description: "An elegant handmade doll with a soft touch.", price: 58, img: "https://i.pinimg.com/736x/3a/c1/35/3ac13588b84f3bc7d60bf217f7fa0d73.jpg" },
    { id: 5, name: "Mia", description: "Cute and lovable doll for all ages.", price: 48, img: "https://i.pinimg.com/736x/df/5f/e8/df5fe8c90096e225b604afd816047487.jpg" },
    { id: 6, name: "Lucy", description: "A delightful doll with charming features.", price: 53, img: "https://i.pinimg.com/736x/39/76/36/3976364aefccc85b2c04ac441c37eeef.jpg" }
  ]);

  const mainColor = "rgba(141, 94, 94, 1)";
  const accentColor = "#c28f8f";
  const cardBg = "#fff0f0";
  const hoverCard = "#e0bebe";

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", backgroundColor: "#f7f2f2", color: mainColor }}>
     
   
      <section style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 20px",
        backgroundColor: mainColor,
        color: "#fff",
        textAlign: "center"
      }}>
        <h1 style={{ fontSize: "3rem", marginBottom: "20px", letterSpacing: "1px" }}>
          Welcome To Doll Store
        </h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "30px", maxWidth: "500px" }}>
          Discover unique handmade dolls filled with love, charm, and imagination.
        </p>
      </section>

    
      <section style={{ padding: "60px 20px" }}>
        <h2 style={{ fontSize: "2rem", textAlign: "center", marginBottom: "40px", color: mainColor }}>
          Featured Dolls
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "25px",
          justifyItems: "center"
        }}>
          {dolls.map(doll => (
            <div key={doll.id} style={{
              backgroundColor: cardBg,
              borderRadius: "20px",
              padding: "20px",
              width: "200px",
              textAlign: "center",
              boxShadow: "0 8px 15px rgba(0,0,0,0.1)",
              transition: "transform 0.3s, box-shadow 0.3s, backgroundColor 0.3s",
              cursor: "pointer"
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 15px 25px rgba(0,0,0,0.2)";
              e.currentTarget.style.backgroundColor = hoverCard;
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 15px rgba(0,0,0,0.1)";
              e.currentTarget.style.backgroundColor = cardBg;
            }}
            >
              <img src={doll.img} alt={doll.name}  style={{ width: "100%", borderRadius: "15px", marginBottom: "15px" }} />
              <h3 style={{ marginBottom: "10px", color: mainColor }}>{doll.name}</h3> 
              <p style={{ marginBottom: "15px", color: mainColor, fontWeight: "bold" }}>${doll.price}</p>
              <Link
                to="/details"
                state={doll} 
                style={{
                  display: "inline-block",
                  padding: "8px 20px",
                  borderRadius: "25px",
                  border: "none",
                  backgroundColor: accentColor,
                  color: "#fff",
                  cursor: "pointer",
                  textDecoration: "none",
                  transition: "0.3s"
                }}
                onMouseOver={e => e.currentTarget.style.backgroundColor="#b87f7f"}
                onMouseOut={e => e.currentTarget.style.backgroundColor=accentColor}
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "80px 20px", backgroundColor: mainColor, textAlign: "center", color: "#fff" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "20px", textAlign:"center" }}>About Us</h2>
        <p style={{ maxWidth: "600px", margin: "0 auto", lineHeight: "1.6", fontSize: "1.1rem", paddingBottom:"50px", paddingTop:"0" }}> 
          At <strong>Doll Store</strong>, Every doll is unique and handmade, using eco-friendly materials. We ensure each doll is safe, charming, and perfect for gifting.
        </p>
      </section>
    </div>
  );
}

export default Home;
