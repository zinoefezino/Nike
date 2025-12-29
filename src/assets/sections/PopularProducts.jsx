import { shoe4, shoe5, shoe6, shoe7 } from "../images";
import { star } from "../icons";
import { useEffect, useRef } from "react";

const PopularProducts = () => {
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

  const products = [
    {
      name: "Nike Air Jordan-01",
      price: "$199.99",
      rating: 4.8,
      image: shoe4,
    },
    {
      name: "Nike Air Jordan-10",
      price: "$149.99",
      rating: 4.7,
      image: shoe5,
    },
    {
      name: "Nike Air Jordan-100",
      price: "$179.99",
      rating: 4.9,
      image: shoe6,
    },
    {
      name: "Nike Air Jordan-001",
      price: "$129.99",
      rating: 4.6,
      image: shoe7,
    },
  ];

  return (
    <section id="products" ref={sectionRef} className="mt-20 max-container">
      <h2 className="font-bold text-4xl mb-12 text-left max-sm:text-center">
        Our <span className="text-red-400">Popular</span> Products
      </h2>

      <p className="text-gray-400 mb-4  leading-7">
        Experience top notch quality and style with our sought-after selections.
        <br /> Discover a world of comfort, design and value
      </p>

      <div className="grid grid-cols-4 gap-6 mt-10 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {products.map((product, index) => (
          <div
            key={index}
            className="flex flex-col justify-center items-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={product.image}
              alt={product.name}
              className="mb-4 w-48 h-48 object-contain"
            />
            <p className="text-gray-400 mb-2 flex items-center gap-1">
              <img src={star} alt="Star" className="inline w-4 h-4" /> (
              {product.rating})
            </p>
            <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
            <p className="text-red-400 font-bold text-xl">{product.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularProducts;
