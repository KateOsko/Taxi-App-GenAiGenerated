import React from "react";

export default function About() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #ffe259 0%, #ffa751 100%)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "3rem",
          maxWidth: "500px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          textAlign: "center",
          marginTop: "-2rem",
        }}
      >
        <h1
          style={{
            color: "#333",
            fontSize: "2.5rem",
            marginBottom: "1.5rem",
          }}
        >
          About Us
        </h1>
        <p
          style={{
            color: "#555",
            fontSize: "1.25rem",
            lineHeight: "1.8",
          }}
        >
          At <strong>Book_A_Taxi</strong>, we are committed to providing reliable,
          safe, and comfortable taxi rides for everyone. Whether it’s your daily
          commute, a trip to the airport, or a night out in town, our mission is
          to make transportation simple, accessible, and stress-free.
        </p>
        <p
          style={{
            color: "#555",
            fontSize: "1.25rem",
            lineHeight: "1.5",
            marginTop: "1rem",
            marginBottom: "2rem",
          }}
        >
          We combine modern technology with professional drivers to deliver a
          seamless booking experience. With <strong>Book_A_Taxi</strong>, you
          can ride with confidence knowing that your comfort and safety are our
          top priorities.
        </p>

        {/* Taxi Image */}
        <img
          src="/taxi.jpg" // replace with your taxi image path
          alt="Taxi"
          style={{
            width: "100%",
            maxWidth: "600px",
            borderRadius: "15px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
          }}
        />
      </div>
    </div>
  );
}
