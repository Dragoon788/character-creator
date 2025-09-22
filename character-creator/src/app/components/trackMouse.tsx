import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface MouseProps {
  offset?: { x: number; y: number };
}

export default function MouseMove({ offset = { x: 0, y: 0 } }: MouseProps) {
  // Position motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth lag with spring
  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  // Rotation motion value
  const rotation = useMotionValue(0);

  useEffect(() => {
    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX + offset.x);
      mouseY.set(e.clientY + offset.y);

      // Compute delta for rotation
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI) * 0.3; // small rotation
      rotation.set(angle);

      lastX = e.clientX;
      lastY = e.clientY;
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, [offset.x, offset.y, mouseX, mouseY, rotation]);

  // Smooth rotation using a spring
  const springRotation = useSpring(rotation, { stiffness: 200, damping: 20 });

  return (
    <motion.div
        className = "absolute top-0 left-0 w-1/25 aspect-square z:100"
      style={{
        x: springX,
        y: springY,
        rotate: springRotation,
      }}
    >
      <img src="textures/Pointer/Pointer4.png" />
    </motion.div>
  );
}
