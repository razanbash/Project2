import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";

function Details() {
  const location = useLocation();
  const doll = location.state;

  
  const [added, setAdded] = useState(false);

  return (
    <div style={{ 
      textAlign: "center", 
      padding: "40px", 
      backgroundColor: "#f2d9d9ff", 
      borderRadius: "10px" 
    }}>
      <h1>{doll.name}</h1>

      <img 
        src={doll.img} 
        alt={doll.name} 
        style={{ width: "250px", borderRadius: "10px", marginTop: "15px" }} 
      />

      <p style={{ fontSize: "1.1rem", fontWeight: "bold", marginTop: "10px" }}>
        Price: ${doll.price}
      </p>

      <p style={{ maxWidth: "500px", margin: "10px auto" }}>
        {doll.description}
      </p>

      <button
        onClick={() => setAdded(true)}
        style={{
          backgroundColor: added ? "green" : "#b07d7d",
          color: "white",
          border: "none",
          borderRadius: "15px",
          padding: "8px 15px",
          cursor: "pointer",
          marginTop: "10px"
        }}
      >
        {added ? "Added to Cart ✓" : "Add to Cart"}
      </button>

      <div style={{ marginTop: "15px" }}>
        <Link 
          to="/" 
          style={{
            backgroundColor: "#8d5e5e",
            color: "white",
            borderRadius: "15px",
            padding: "8px 15px",
            textDecoration: "none"
          }}
        >
          ← Back
        </Link>
      </div>
    </div>
  );
}

export default Details;
