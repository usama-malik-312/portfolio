import React from 'react';

const Heading = ({ text, color }) => {
  return (
    <h1 
    style={{
        fontFamily:"var(--font-instrument), serif",
        fontSize:"clamp(2rem, 4vw, 3rem)",
        fontWeight:400,
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        color: color || "var(--text-main)",
        letterSpacing: "-0.02em",
        marginBottom: "24px"
    }}>
      {text}
    </h1>
  );
}

export default Heading;
