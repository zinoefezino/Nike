import { support, truckFast, shieldTick } from "../icons";
import { useEffect, useRef } from "react";

const Services = () => {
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

  const Service = [
    {
      title: "Free Shipping",
      description: "Enjoy free shipping on all orders over $50.",
      iconURL: truckFast,
    },
    {
      title: "24/7 Support",
      description: "Our support team is here to help you anytime.",
      iconURL: support,
    },
    {
      title: "Secure Payment",
      description: "Shop with confidence using our secure payment methods.",
      iconURL: shieldTick,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="max-container flex justify-center flex-wrap gap-9 mt-20"
    >
      {Service.map((service, index) => (
        <div
          key={index}
          className="flex flex-col justify-center items-center text-center px-10 py-16 rounded-[20px] shadow-lg shadow-3xl sm:w-[350px] sm:min-w-[350px] w-full"
        >
          <img
            src={service.iconURL}
            alt={service.title}
            width={24}
            height={24}
            className="w-11 h-11 mb-4 rounded-full bg-red-400"
          />
          <h3 className="font-bold text-xl mb-2">{service.title}</h3>
          <p className="text-gray-400 leading-7">{service.description}</p>
        </div>
      ))}
    </section>
  );
};

export default Services;
