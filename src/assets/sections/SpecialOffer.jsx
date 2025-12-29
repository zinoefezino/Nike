import Button from "../../components/Button";
import { arrowRight } from "../icons";
import { offer } from "../images";
import { useEffect, useRef } from "react";

const SpecialOffer = () => {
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
      ref={sectionRef}
      className="max-container mt-20 flex items-center max-xl:flex-col-reverse gap-10"
    >
      <div className="flex-1">
        <img
          src={offer}
          width={773}
          height={687}
          className="object-contain w-full"
        />
      </div>
      <div className="flex-1">
        <h2 className="font-bold text-4xl mb-12 text-left lg:max-w-lg ">
          <span className="text-red-400">Special</span> Offer
        </h2>
        <p className="text-gray-400 leading-7">
          Embark on a shopping journey that redefines your experience with
          unbeatable deals. From premier selections to incredible savings, we
          offer unparalleled vlaue that sets us apart.
        </p>
        <p className="mt-5 text-gray-400 mb-7 leading-7">
          Navigate a realm of possibilities designed to fulfill your unique
          desires, surpassing the loftiest expectations. Your journey with us is
          nothing short of exceptional.
        </p>

        <div className="flex flex-wrap gap-4 mt-11 ">
          <Button label="Shop now" iconURL={arrowRight} />
          <Button
            label="Learn more"
            backgroundColor="bg-transparent"
            borderColor="border-gray-400"
            textColor="text-gray-400"
          />
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;
