import Button from "../../components/Button";
import { shoe8 } from "../images";
import { useEffect, useRef } from "react";

const SuperQuality = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("slide-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="max-container mt-20 flex items-center justify-between max-lg:flex-col gap-10 w-full"
    >
      <div className="flex-1">
        <h2 className="font-bold text-4xl mb-12 text-left lg:max-w-lg ">
          We Provide You <span className="text-red-400">Super Quality</span>{" "}
          Shoes
        </h2>
        <p className="text-gray-400 leading-7">
          Ensuring premium comfort and style, our meticulously crafted footwear
          is designed to elevate your experience, providing you with unmatched
          quality , innovations and a touch of elegance.
        </p>
        <p className="mt-5 text-gray-400 mb-7 leading-7">
          Our dedication to details and excellence ensures your satisfaction.
        </p>

        <Button label="View details" />
      </div>

      <div className="flex-1 flex justify-center max-lg:mt-10 max-sm:mt-10">
        <img
          src={shoe8}
          alt="super quality shoes"
          width={500}
          height={500}
          className="w-full h-auto object-contain"
        />
      </div>
    </section>
  );
};

export default SuperQuality;
