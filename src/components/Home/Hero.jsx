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
          showArrows={false}
          showStatus={false}
          interval={3000}>
          <div className=" bg-gradient-to-r from-[#FFFBDE] from-65% to-35% via-transparent to-[#129990]">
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
                className="w-full h-[600px] object-cover"
              />
            </div>
          </div>
          </div>
          <div className=" bg-gradient-to-r from-[#F0F2BD] from-65% to-35% via-transparent to-[#CA7842]">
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
                className="w-full h-[600px] object-cover"
              />
            </div>
          </div>
          </div>
          <div className=" bg-gradient-to-r from-[#EFEEEA] from-65% to-35% via-transparent to-[#273F4F]">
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
                className="w-full h-[600px] object-cover"
              />
            </div>
          </div>
          </div>
          <div className=" bg-gradient-to-r from-[#FAF6E9] from-65% to-35% via-transparent to-[#A0C878]">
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
                className="w-full h-[600px] object-cover"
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