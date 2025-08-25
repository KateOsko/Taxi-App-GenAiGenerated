import React from "react";

export default function Home() {
  return (
    <div style={{
      background: "linear-gradient(135deg, #ffe259 0%, #ffa751 100%)",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <h1 style={{ color: "#333", fontSize: "3rem", marginBottom: "1rem" }}>
        Welcome to Book_A_Taxi
      </h1>
      <p style={{ color: "#444", fontSize: "1.5rem", marginBottom: "6rem" }}>
        Your convenient taxi ride booking service.
      </p>
      <img
        src="/taxi.jpg"
        alt="Taxi"
        style={{
          width: "500px",
          maxWidth: "70vw",
          borderRadius: "20px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
          marginTop: "-3rem"
        }}
      />
    </div>
  );
}