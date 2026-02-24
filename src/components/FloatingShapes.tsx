import { useEffect, useState } from "react";

interface Shape {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  type: "circle" | "diamond" | "dot";
  opacity: number;
}

const FloatingShapes = ({
  count = 12,
  className = "",
  color = "primary",
}: {
  count?: number;
  className?: string;
  color?: string;
}) => {
  const [shapes, setShapes] = useState<Shape[]>([]);

  useEffect(() => {
    const types: Shape["type"][] = ["circle", "diamond", "dot"];
    setShapes(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 12 + 4,
        duration: Math.random() * 15 + 10,
        delay: Math.random() * 8,
        type: types[i % 3],
        opacity: Math.random() * 0.15 + 0.05,
      }))
    );
  }, [count]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {shapes.map((s) => (
        <div
          key={s.id}
          className={`absolute ${
            s.type === "diamond" ? "rotate-45" : ""
          } ${
            s.type === "dot"
              ? `rounded-full bg-${color}`
              : s.type === "circle"
              ? `rounded-full border border-${color}`
              : `border border-${color}`
          }`}
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animation: `floating ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingShapes;
