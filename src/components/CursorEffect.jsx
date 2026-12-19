
import { useEffect } from "react";
import "./CursorEffect.css";

function CursorEffect() {
  useEffect(() => {
    const cursor = document.querySelector(".custom-cursor");

    if (!cursor) return;

    const moveCursor = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <div className="custom-cursor">
      <span className="cursor-green"></span>
      <span className="cursor-orange"></span>
    </div>
  );
}

export default CursorEffect;
