import { useEffect, useState } from "react";

export default function Footer({ darkMode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <footer
      className={`mt-auto py-3 w-100 text-center footer-slide`}
      style={{
        background: darkMode
          ? "linear-gradient(135deg, #1a1a1a, #2c2c2c)"
          : "linear-gradient(135deg, #ffffff, #f2f2f2)",
        transition: "all 0.6s ease",
        borderTopLeftRadius: "15px",
        borderTopRightRadius: "15px",
        boxShadow: "0 -5px 15px rgba(0,0,0,0.1)"
      }}
    >
      <p
        className={`mb-0 ${visible ? "slide-up" : ""}`}
        style={{
          fontSize: "0.95rem",
          letterSpacing: "0.5px",
          color: darkMode ? "#f0f0f0" : "#333",
          transition: "color 0.5s ease"
        }}
      >
        Every quote tells a story, every word sparks a dream — <strong>Quotify ✨</strong>
      </p>
    </footer>
  );
}
