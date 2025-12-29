import { footerLogo } from "../images";
import { facebook, twitter, instagram, copyrightSign } from "../icons";
const Footer = () => {
  const socialMedia = [
    { src: facebook, alt: "Facebook" },
    { src: twitter, alt: "Twitter" },
    { src: instagram, alt: "Instagram" },
  ];

  const footerLinks = [
    {
      title: "Products",
      links: ["Nike Air Max", "Nike Air Force", "Nike Dunk", "Nike Blazer"],
    },
    {
      title: "Support",
      links: ["Contact Us", "FAQs", "Shipping", "Returns"],
    },
    {
      title: "Get in Touch",
      links: ["customer@nike.com", "+1 234 567 8901", "123 Nike St, Beaverton"],
    },
  ];

  return (
    <footer className="max-container bg-black px-10 py-16 mt-20 slide-in">
      <div className="flex justify-between items-start gap-20 flex-wrap max-lg:flex-col">
        <div className="flex flex-col items-start">
          <a href="/">
            <img
              src={footerLogo}
              width={150}
              alt="Nike Footer Logo"
              height={46}
            />
          </a>
          <p className="mt-6 text-base leading-7 text-white sm:max-w-sm">
            Get shoes ready for the new term at your nearest Nike store. Find
            Your Perfect Size In Store. Ger Rewards
          </p>
          <div className="flex items-center gap-5 mt-8">
            {socialMedia.map((icon, index) => (
              <div
                key={index}
                className="flex justify-center items-center w-12 h-12 cursor-pointer bg-white rounded-full"
              >
                <img src={icon.src} alt={icon.alt} width={24} height={24} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-1 justify-between lg:gap-10 gap-20 flex-wrap">
          {footerLinks.map((linkGroup, index) => (
            <div key={index} className="flex flex-col gap-6 min-w-[150px]">
              <h3 className="text-xl font-bold text-white">
                {linkGroup.title}
              </h3>
              <ul className="flex flex-col gap-4">
                {linkGroup.links.map((link, linkIndex) => (
                  <li
                    key={linkIndex}
                    className="text-gray-400 hover:text-red-400 cursor-pointer"
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between text-white mt-24 max-sm:flex-col max-sm:items-center">
        <div className="flex flex-1 justify-start cursor-pointer gap-2">
          <img
            src={copyrightSign}
            alt="Copyright Sign"
            width={20}
            height={20}
            className="rounded-full m-0"
          />
          <p>Copyright. All Rights Reserved</p>
        </div>

        <p className="cursor-pointer">Terms & Conditions</p>
      </div>
    </footer>
  );
};

export default Footer;
