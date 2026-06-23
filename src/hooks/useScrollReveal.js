import { useEffect } from "react";

/**
 * Attaches an IntersectionObserver to every element that has the class
 * "reveal" or "reveal-left" and adds "visible" once the element enters
 * the viewport. Works with the CSS in index.css.
 */
export default function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll(".reveal, .reveal-left");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  });
}
