import React from "react";

export default function ExampleComponent({ text }) {
  return (
    <div style={{ padding: "1rem", border: "1px solid #ccc", margin: "1rem 0" }}>
      <strong>Example Component:</strong> {text}
    </div>
  );
}