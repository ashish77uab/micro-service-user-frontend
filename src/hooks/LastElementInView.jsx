import React, { useEffect, useRef } from "react";

export const LastElementInView = ({
  children,
  index,
  length,
  isInView,
  block,
}) => {
  const ref = useRef(null);

  useEffect(() => {
    if (length - 1 === index && !block) {
      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            isInView(true);
          }
        },
        { threshold: 0.1, rootMargin: "100px" }
      );

      const element = ref.current;
      if (element) {
        intersectionObserver.observe(element);
      }

      return () => {
        if (element) {
          intersectionObserver.unobserve(element);
        }
      };
    }
  }, [index, length, isInView, block]);

  if (length - 1 === index) {
    return <div ref={ref}>{children}</div>;
  }

  return <>{children}</>;
};
