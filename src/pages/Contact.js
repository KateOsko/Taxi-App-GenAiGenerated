import React from "react";

export default function Contact() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #ffe259 0%, #ffa751 100%)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "4rem 2rem 2rem 2rem",
      }}
    >
<div
  style={{
    background: "white",
    borderRadius: "20px",
    padding: "3rem",
    width: "100%",
    maxWidth: "500px", // increased width
    boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
    textAlign: "center",
    marginTop: "-4rem",
  }}
      >
        <h1
          style={{
            color: "#333",
            fontSize: "2.5rem",
            marginBottom: "1.5rem",
          }}
        >
          Contact Us
        </h1>
        <p style={{ fontSize: "1.25rem", color: "#555", marginBottom: "0.75rem" }}>
          Email: support@bookataxi.com
        </p>
        <p style={{ fontSize: "1.25rem", color: "#555" }}>
          Phone: +1 234 567 890
        </p>

        {/* Taxi Image */}
        <img
          src="/taxi2.jpg" // replace with your taxi image path
          alt="Taxi"
          style={{
            width: "100%",
            maxWidth: "400px",
            marginTop: "2rem",
            borderRadius: "15px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
          }}
        />
      </div>
    </div>
  );
}
