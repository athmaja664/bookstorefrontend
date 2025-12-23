import React from "react";

function Paymentsuccess() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      
      <div
        style={{
          width: "140px",
          height: "140px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img
          src="https://cdn-icons-gif.flaticon.com/17905/17905168.gif" 
          alt="Payment Successful"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      <h1 style={{ marginTop: "40px", fontSize: "28px", color: "#047857" }}>
        Payment Successful 🎉✨
      </h1>

      <p style={{ marginTop: "10px", fontSize: "18px", color: "#232463ff" }}>
        Continue to Shop
      </p>

      <p style={{ marginTop: "5px", fontSize: "14px", color: "#4a3a7cff" }}>
        Thanks for trusting us
      </p>

      <button
        style={{
          marginTop: "30px",
          padding: "12px 30px",
          background: "#170a33ff",
          color: "white",
          border: "none",
          borderRadius: "30px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Keep Shopping
      </button>
    </div>
  );
}

export default Paymentsuccess;
