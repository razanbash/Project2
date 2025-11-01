import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon 💖");
    setFormData({ name: "", email: "", message: "" });
  };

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
      <h1 style={{ color: "#8d5e5e" }}>Contact Us</h1>
      <p style={{ fontSize: "1.1rem", marginBottom: "30px" }}>
        We'd love to hear from you! Whether you have a question about our dolls,
        feedback, or just want to say hi drop us a message below 💌
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            width: "80%",
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{
            width: "80%",
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ccc",
          }}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
          style={{
            width: "80%",
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          style={{
            backgroundColor: "#b07d7d",
            color: "white",
            border: "none",
            borderRadius: "15px",
            padding: "10px 20px",
            cursor: "pointer",
            fontSize: "1rem",
            marginTop: "10px",
          }}
        >
          Send Message
        </button>
      </form>

      <div style={{ marginTop: "40px" }}>
        <h2 style={{ color: "#b07d7d" }}>Other Ways To Reach Us</h2>
        <p>📞 +962 7 9999 9999</p>
        <p>📧 support@dollstore.com</p>

        <div style={{ marginTop: "10px" }}>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#8d5e5e", margin: "0 10px", textDecoration: "none" }}
          >
            Instagram
          </a>
          |
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#8d5e5e", margin: "0 10px", textDecoration: "none" }}
          >
            Facebook
          </a>
          |
          <a
            href="https://www.tiktok.com"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#8d5e5e", margin: "0 10px", textDecoration: "none" }}
          >
            TikTok
          </a>
        </div>
      </div>
    </div>
  );
}
