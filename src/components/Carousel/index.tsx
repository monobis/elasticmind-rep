"use client";
import {
  useState,
  useEffect,
  useRef,
  ReactNode,
  Children,
  cloneElement,
  isValidElement,
} from "react";
import styles from "./styles.module.css";
import { motion, useAnimation, useMotionValue } from "framer-motion";

interface ICarouselProps {
  children: ReactNode;
}

export function Carousel({ children }: ICarouselProps) {
  const [singleWidth, setSingleWidth] = useState<number>(0);
  const [ready, setReady] = useState<boolean>(false);
  const innerRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const x = useMotionValue(0);

  const childArray = Children.toArray(children);

  useEffect(() => {
    if (!innerRef.current) return;

    const measure = () => {
      const half = innerRef.current!.scrollWidth / 2;
      setSingleWidth(half);
      setReady(true);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(innerRef.current);
    return () => observer.disconnect();
  }, []);

  async function handleDragEnd() {
    const currentX = x.get();

    if (currentX <= -singleWidth) {
      // chegou no fim — salta silenciosamente pro início equivalente
      x.set(currentX + singleWidth);
      await controls.start({ x: x.get(), transition: { duration: 0 } });
    } else if (currentX > 0) {
      // passou do início — salta pro fim equivalente
      x.set(currentX - singleWidth);
      await controls.start({ x: x.get(), transition: { duration: 0 } });
    }
  }

  return (
    <div className={styles.containerCarousel}>
      <motion.div className={styles.carousel} whileTap={{ cursor: "grabbing" }}>
        <motion.div
          ref={innerRef}
          className={styles.inner}
          drag="x"
          dragConstraints={{ right: 0, left: -(singleWidth * 2) }}
          dragElastic={0}
          style={{ x }}
          animate={controls}
          onDragEnd={handleDragEnd}
          initial={{ x: 0 }}
        >
          {/* original */}
          {childArray.map((child, i) => (
            <span key={`orig-${i}`} style={{ display: "contents" }}>
              {child}
            </span>
          ))}
          {/* clone para o loop */}
          {ready &&
            childArray.map((child, i) => (
              <span
                key={`clone-${i}`}
                style={{ display: "contents" }}
                aria-hidden="true"
              >
                {child}
              </span>
            ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
