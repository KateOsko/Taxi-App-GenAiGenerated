import React from "react";

export default function Services() {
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
          width: "90%",
          maxWidth: "500px",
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
          Our Services
        </h1>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {["City Rides", "Airport Transfers", "Outstation Trips", "Corporate Bookings"].map(
            (service, i) => (
              <li
                key={i}
                style={{
                  fontSize: "1.25rem",
                  color: "#555",
                  padding: "0.75rem 0",
                  borderBottom: i !== 3 ? "1px solid #eee" : "none",
                }}
              >
                {service}
              </li>
            )
          )}
        </ul>

        {/* Taxi Image */}
        <img
          src="/taxi3.png" // replace with your taxi image path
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
