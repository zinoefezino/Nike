import { useEffect, useRef } from "react";
import { customer1, customer2 } from "../images";
import { star } from "../icons";

const CustomerReview = () => {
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

  const Review = [
    {
      img: customer1,
      name: "John Doe",
      feedback:
        "Amazing service and top-notch products! Highly recommend to everyone.",
      rating: 5,
    },
    {
      img: customer2,
      name: "Jane Smith",
      feedback: "A fantastic shopping experience with great customer support.",
      rating: 4.5,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="max-container mt-20 bg-blue-50 p-10  slide-in"
    >
      <h3 className="text-4xl font-bold text-center">
        What Our
        <span className="text-red-400"> Customers</span> Say?
      </h3>
      <p className="info-text m-auto mt-4 max-w-lg text-center text-gray-400">
        Hear genuine stories from our satisfied customers about their
        exceptional experiences with us.
      </p>

      <div className="mt-24 flex flex-1 justify-evenly items-center max-lg:flex-col gap-14">
        {Review.map((review, index) => (
          <div
            key={index}
            className="flex flex-col justify-center items-center text-center px-8 py-10 rounded-[20px] shadow-lg shadow-3xl sm:w-[350px] sm:min-w-[350px] w-full"
          >
            <img
              src={review.img}
              alt={review.name}
              width={80}
              height={80}
              className="w-20 h-20 mb-6 rounded-full object-cover"
            />
            <h3 className="font-bold text-xl mb-4">{review.name}</h3>
            <p className="text-gray-400 leading-7 mb-6">{review.feedback}</p>
            <p className="text-gray-400  flex items-center gap-1">
              <img
                src={star}
                alt="star icon"
                className="w-5 h-5 inline-block mr-2"
              />
              ({review.rating})
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CustomerReview;
