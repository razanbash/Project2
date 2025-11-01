import React from "react";

export default function About() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "40px",
        backgroundColor: "#f5eaea",
        borderRadius: "15px",
        maxWidth: "800px",
        margin: "40px auto",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ color: "#8d5e5e" }}>About Dolls Store</h1>

      <p style={{ fontSize: "1.1rem", marginTop: "10px" }}>
        Welcome to <strong>Dolls Store</strong>  your destination for
        beautiful, handcrafted dolls made with love and creativity.  
        Every doll tells a story and brings joy to every heart it meets.
      </p>

      <section style={{ marginTop: "30px" }}>
        <h2 style={{ color: "#b07d7d" }}>Our Story</h2>
        <p>
          Dolls Store started as a small passion project by a group of artists
          who wanted to bring imagination to life. Today, we continue that dream
          by designing unique dolls that reflect love, art, and emotion.
        </p>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2 style={{ color: "#b07d7d" }}>Our Mission</h2>
        <p>
          To spread happiness through creativity and craftsmanship, making every
          doll a special part of someone’s story.
        </p>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2 style={{ color: "#b07d7d" }}>Meet Our Team</h2>
        <p>
          We are a small but passionate team of designers, dreamers, and
          doll-lovers dedicated to creating high-quality products and sharing
          joy through every piece.
        </p>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2 style={{ color: "#b07d7d" }}>Our Creations</h2>
        <div>
          <img
            src="https://i.pinimg.com/736x/30/55/d4/3055d4e39f79e13d47633faff4a1c95b.jpg"
            alt="Handmade Doll 1"
            style={{
              width: "150px",
              borderRadius: "15px",
              margin: "10px",
              boxShadow: "0 0 5px rgba(0,0,0,0.2)",
            }}
          />
          <img
            src="https://i.pinimg.com/736x/29/c7/44/29c7445b17055d622873c0736ccc5d59.jpg"
            alt="Handmade Doll 2"
            style={{
              width: "150px",
              borderRadius: "15px",
              margin: "10px",
              boxShadow: "0 0 5px rgba(0,0,0,0.2)",
            }}
          />
          <img
            src="https://i.pinimg.com/736x/5b/a6/bd/5ba6bd71dcf3e0b44bc142d23b8cd0a7.jpg"
            alt="Handmade Doll 3"
            style={{
              width: "150px",
              borderRadius: "15px",
              margin: "10px",
              boxShadow: "0 0 5px rgba(0,0,0,0.2)",
            }}
          />
        </div>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2 style={{ color: "#b07d7d" }}>Contact Us</h2>
        <p>
          💌 Have any questions? Reach out to us at{" "}
          <a
            href="mailto:support@dollstore.com"
            style={{ color: "#8d5e5e", textDecoration: "none" }}
          >
            support@dollstore.com
          </a>
        </p>
      </section>
    </div>
  );
}
