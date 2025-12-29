import Button from "../../components/Button";
import { arrowRight } from "../icons";
import { bigShoe1 } from "../images";

const Hero = () => {
  return (
    <section
      id="home"
      className="w-full flex md:flex-row flex-col justify-center min-h-[80vh] max-sm:min-h-[60vh] gap-10 max-container p-6 slide-in"
    >
      <div
        className="absolute top-0 right-0 w-1/2 h-screen bg-repeat bg-center -z-10 hidden lg:block"
        // style={{ backgroundImage: "url('/images/collection-background.svg')" }}
      ></div>
      <div className="relative w-full md:w-1/2 xl:w-2/5 flex flex-col justify-center items-start pt-15 max-sm:pt-8">
        <p className="text-xl font-montserrat text-red-400 ">
          Our Summer Collection
        </p>
        <h1 className="mt-5 font-palanquin text-6xl max-sm:text-[36px] max-sm:leading-none font-bold leading-tight">
          <span className="block">The New Arrival</span>

          <span className="block mt-3">
            <span className="text-red-400">Nike </span>Shoes
          </span>
        </h1>

        <p className="text-gray-400 text-lg leading-8 mt-6 mb-10 sm:max-w-sm">
          Discover stylish Nike arrivals, quality comfort, and innovation for
          your active life.
        </p>
        <Button label="Shop now" iconURL={arrowRight} />

        <div className="flex justify-start items-start w-full mt-20 gap-16 max-sm:gap-8">
          <div>
            <p className="text-4xl font-bold font-palanquin">1k+</p>
            <p className="leading-7 text-gray-400">Brands</p>
          </div>

          <div>
            <p className="text-4xl font-bold font-palanquin">500+</p>
            <p className="leading-7 text-gray-400">Shops</p>
          </div>

          <div>
            <p className="text-4xl font-bold font-palanquin">250k+</p>
            <p className="leading-7 text-gray-400">Customers</p>
          </div>
        </div>
      </div>

      <div
        className="relative flex-1 flex justify-center items-center xl:min-h-screen max-xl:py-40 bg-repeat bg-center"
        style={{ backgroundImage: "url('/images/collection-background.svg')" }}
      >
        <img
          src={bigShoe1}
          alt="shoe collection"
          width={610}
          height={500}
          className="object-contain relative z-10"
        />
      </div>
    </section>
  );
};

export default Hero;
