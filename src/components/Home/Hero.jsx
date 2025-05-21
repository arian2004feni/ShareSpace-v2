import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

const Hero = () => {
  return (
    <section>
      <div className="">
        <Carousel
          autoPlay
          infiniteLoop
          showThumbs={false}
          stopOnHover={false}
          showArrows={false}
          showStatus={false}
          transitionTime={1500}
          interval={5000}>
          <div className="bg_interval from-[#FFFBDE] to-[#129990] dark:to-[#FFFBDE] dark:from-[#129990]">
            <div className="container mx-auto flex flex-col lg:flex-row w-full items-center gap-8 py-30">
            <div className="space-y-5 text-start">
              <h1 className="text-6xl font-bold">We Find Your Perfect Roommates</h1>
              <p className="text-base-content text-xl">
                Things are never quite as scary when you've got a perfect Roommate.
              </p>
              <button className="btn btn-primary">Get Started</button>
            </div>
            <div className="w-7xl h-full flex items-center">
              <img
                src="img/hero-1.jpg"
                alt="Roommates matching"
                className="w-full h-[600px] object-cover shadow-2xl"
              />
            </div>
          </div>
          </div>
          <div className="bg_interval from-[#90D1CA] to-[#393E46] dark:to-[#90D1CA] dark:from-[#393E46]">
            <div className="container mx-auto flex flex-col lg:flex-row w-full items-center gap-8 py-30">
            <div className="space-y-5 text-start">
              <h1 className="text-6xl font-bold">We Find Your Perfect Roommates</h1>
              <p className="text-base-content text-xl">
                Things are never quite as scary when you've got a perfect Roommate.
              </p>
              <button className="btn btn-primary">Get Started</button>
            </div>
            <div className="w-7xl h-full flex items-center">
              <img
                src="img/hero-2.jpg"
                alt="Roommates matching"
                className="w-full h-[600px] object-cover object-top shadow-2xl"
              />
            </div>
          </div>
          </div>
          <div className="bg_interval from-[#EFEEEA] to-[#273F4F] dark:to-[#EFEEEA] dark:from-[#273F4F]">
            <div className="container mx-auto flex flex-col lg:flex-row w-full items-center gap-8 py-30">
            <div className="space-y-5 text-start">
              <h1 className="text-6xl font-bold">We Find Your Perfect Roommates</h1>
              <p className="text-base-content text-xl">
                Things are never quite as scary when you've got a perfect Roommate.
              </p>
              <button className="btn btn-primary">Get Started</button>
            </div>
            <div className="w-7xl h-full flex items-center">
              <img
                src="img/hero-4.jpg"
                alt="Roommates matching"
                className="w-full h-[600px] object-cover object-top shadow-2xl"
              />
            </div>
          </div>
          </div>
          <div className="bg_interval from-[#F1EFEC] to-[#604652] dark:to-[#F1EFEC] dark:from-[#604652]">
            <div className="container mx-auto flex flex-col lg:flex-row w-full items-center gap-8 py-30">
            <div className="space-y-5 text-start">
              <h1 className="text-6xl font-bold">We Find Your Perfect Roommates</h1>
              <p className="text-base-content text-xl">
                Things are never quite as scary when you've got a perfect Roommate.
              </p>
              <button className="btn btn-primary">Get Started</button>
            </div>
            <div className="w-7xl h-full flex items-center">
              <img
                src="img/hero-3.webp"
                alt="Roommates matching"
                className="w-full h-[600px] object-cover object-top shadow-2xl"
              />
            </div>
          </div>
          </div>
          
        </Carousel>
      </div>
    </section>
  );
};

export default Hero;