
import * as React from 'react';

export default function Footer() {
  return (
    <section className="hero"  style={{
      backgroundColor:"#0b0b0b",
      color:"var(--text-muted)",
      boxShadow:'none',
      borderTop:"1px solid rgba(255,255,255,0.08)",
      padding : "18px",
      textAlign: "center",
      fontFamily: "var(--font-inter), sans-serif",
      fontSize: "0.85rem"
    }}>
    <p>© 2026 Usama Bin Tahir · Full Stack Developer · Open to Remote Opportunities</p>
  </section>
  );
}
