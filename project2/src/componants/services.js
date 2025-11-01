import React from "react";

export default function Services() {
  const services = [
    {
      title: "Custom Handmade Dolls",
      description:
        "Get your own personalized doll crafted with care and creativity — choose the outfit, hairstyle, and even facial expressions!",
      img: "https://i.pinimg.com/1200x/b3/15/07/b31507e8458058086376c6c62d7e1192.jpg",


    },
    {
      title: "Doll Repair & Restoration",
      description:
        "We bring your old or damaged dolls back to life with our professional repair and restoration service.",
      img: "https://i.pinimg.com/736x/87/3f/4d/873f4d222dc329ba27f4afc7325f4ff4.jpg",
    },
    {
      title: "Limited Edition Collections",
      description:
        "Explore our exclusive seasonal and limited-edition dolls — designed for collectors who love uniqueness.",
      img: "https://i.pinimg.com/1200x/d6/d0/b1/d6d0b1c1fc1ca1450cc8b86787ff0c32.jpg",
    },
    {
      title: "Gift Wrapping & Packaging",
      description:
        "Every order can be beautifully wrapped perfect for birthdays, holidays, or special surprises.",
      img: "https://i.pinimg.com/736x/bd/b5/89/bdb589b60e40abee518d2eb9a98d836d.jpg",
    },

     {
      title: "Workshops & Events",
      description:
        "Join our fun and creative doll-making workshops perfect for kids and adults alike!",
      img: "https://i.pinimg.com/736x/64/7f/d2/647fd2314a58f7e7edc0bd3abeef0eea.jpg",
     },

    {
      title: "retail Partnership",
      description:
        "Are you a boutique or gift shop? Partner with us to stock our unique dolls in your store.",
      img: "https://i.pinimg.com/736x/c8/96/93/c896937dfe53afc855a704cd44210138.jpg",
    }
  ];

  return (
    <div
      style={{
        textAlign: "center",
        padding: "40px",
        backgroundColor: "#f5eaea",
        borderRadius: "15px",
        maxWidth: "1000px",
        margin: "40px auto",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ color: "#8d5e5e", marginBottom: "20px" }}>Our Services</h1>
      <p style={{ fontSize: "1.1rem", marginBottom: "30px" }}>
        At <strong>Dolls Store</strong>, we don’t just sell dolls  we create
        memories and magic ✨  
        Here’s what we can do for you:
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
          justifyItems: "center",
        }}
      >
        {services.map((service, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#fff",
              borderRadius: "15px",
              padding: "20px",
              boxShadow: "0 0 5px rgba(0,0,0,0.1)",
              maxWidth: "300px",
            }}
          >
            <img
              src={service.img}
              alt={service.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            />
            <h3 style={{ color: "#b07d7d" }}>{service.title}</h3>
            <p style={{ fontSize: "0.95rem" }}>{service.description}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "40px" }}>
        <h2 style={{ color: "#b07d7d" }}>Need a Special Service?</h2>
        <p>
          Contact us for custom requests or special orders at{" "}
          <a
            href="mailto:support@dollstore.com"
            style={{ color: "#8d5e5e", textDecoration: "none" }}
          >
            support@dollstore.com
          </a>
        </p>
      </div>
    </div>
  );
}
