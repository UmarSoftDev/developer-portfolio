
import { useEffect, useRef, useState, Suspense } from "react";
import "./LazySection.css";

function LazySection({ children, placeholderHeight, id }) {
  const sentinelRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sentinelRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        root: null,
        rootMargin: "0px 0px 150px 0px",
        threshold: 0,
      }
    );

    observer.observe(element);

     // Check whether the section is already above the viewport
    const rect = element.getBoundingClientRect();

    

    if (rect.bottom < 0) {
        setIsVisible(true);
        observer.unobserve(element);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="lazy-section">

        {/* <div id={id} /> */}
      <div
        id={id}
        ref={sentinelRef}
        className="lazy-section-sentinel"
        aria-hidden="true"
      />

      {isVisible ? (
        <Suspense
          fallback={
            <div
            
              className="lazy-placeholder"
              style={{ minHeight: placeholderHeight }}

            >
              <div className="lazy-loader"></div>
            </div>
          }
        >
          {children}
        </Suspense>
      ) : (
        <div
           
          className="lazy-placeholder"
          style={{ minHeight: placeholderHeight }}
        >
          <div className="lazy-loader"></div>
        </div>
      )}
    </div>
  );
}

export default LazySection;
