import React, { useState } from "react";

export default function BookRide() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    pickup: "",
    drop: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const services = [
    "City Ride",
    "Airport Transfer",
    "Outstation Trip",
    "Corporate Booking",
  ];

  function validate() {
    const newErrors = {};
    if (!form.name) newErrors.name = "Name is required";
    if (!form.phone || !/^\d{10}$/.test(form.phone))
      newErrors.phone = "Valid 10-digit phone required";
    if (!form.service) newErrors.service = "Select a service";
    if (!form.pickup) newErrors.pickup = "Pickup location required";
    if (!form.drop) newErrors.drop = "Drop location required";
    return newErrors;
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  }

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #ffe259 0%, #ffa751 100%)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "3rem 2rem 2rem 2rem",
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
          marginTop: "-3rem",
          width: "100%",
        }}
      >
        <h1 style={{ color: "#333", fontSize: "2.5rem", marginBottom: "2rem", marginBottom: "1.5rem" }}>
          Book a Ride
        </h1>


        {submitted ? (
          <p
            style={{
              fontSize: "1.25rem",
              color: "#555",
            }}
          >
            Thank you for booking! We will contact you soon.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {/* Name */}
            <div style={{ textAlign: "left" }}>
              <label style={{ fontWeight: "bold" }}>Name:</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  marginTop: "0.25rem",
                }}
              />
              {errors.name && (
                <span style={{ color: "red", fontSize: "0.9rem" }}>
                  {errors.name}
                </span>
              )}
            </div>

            {/* Phone */}
            <div style={{ textAlign: "left" }}>
              <label style={{ fontWeight: "bold" }}>Phone:</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  marginTop: "0.25rem",
                }}
              />
              {errors.phone && (
                <span style={{ color: "red", fontSize: "0.9rem" }}>
                  {errors.phone}
                </span>
              )}
            </div>

            {/* Service */}
            <div style={{ textAlign: "left" }}>
              <label style={{ fontWeight: "bold" }}>Service:</label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  marginTop: "0.25rem",
                }}
              >
                <option value="">Select Service</option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {errors.service && (
                <span style={{ color: "red", fontSize: "0.9rem" }}>
                  {errors.service}
                </span>
              )}
            </div>

            {/* Pickup */}
            <div style={{ textAlign: "left" }}>
              <label style={{ fontWeight: "bold" }}>Pickup Location:</label>
              <input
                name="pickup"
                value={form.pickup}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  marginTop: "0.25rem",
                }}
              />
              {errors.pickup && (
                <span style={{ color: "red", fontSize: "0.9rem" }}>
                  {errors.pickup}
                </span>
              )}
            </div>

            {/* Drop */}
            <div style={{ textAlign: "left" }}>
              <label style={{ fontWeight: "bold" }}>Drop Location:</label>
              <input
                name="drop"
                value={form.drop}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  marginTop: "0.25rem",
                }}
              />
              {errors.drop && (
                <span style={{ color: "red", fontSize: "0.9rem" }}>
                  {errors.drop}
                </span>
              )}
            </div>

            <button
              type="submit"
              style={{
                marginTop: "1rem",
                padding: "0.75rem",
                borderRadius: "10px",
                border: "none",
                backgroundColor: "#ffa751",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "1rem",
                transition: "background 0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#ffb972")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#ffa751")}
            >
              Book Now
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
