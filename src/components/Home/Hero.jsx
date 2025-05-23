import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

const Hero = ({handleScroll}) => {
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
          <div className="bg_interval h-full from-[#FFFBDE] to-[#129990] dark:to-[#FFFBDE] dark:from-[#129990]">
            <div className="container mx-auto px-10 flex flex-col-reverse xl:flex-row w-full items-center justify-between gap-8 py-16 sm:py-30">
            <div className="space-y-5 max-xl:inline-flex flex-col items-center justify-center text-start">
              <h1 className="md:text-6xl font-bold max-xl:w-xl max-sm:w-auto text-4xl max-xl:text-center">Find Your Ideal Roommate,</h1>
              <p className="text-base-content text-xl max-md:text-center">
                Life’s better when you share it with the right person.
              </p>
              <div><button onClick={handleScroll} className="btn btn-primary">Get Started</button></div>
            </div>
            <div>
              <img
                src="img/hero-1.jpg"
                alt="Roommates matching"
                className="sm:min-w-xl md:min-w-2xl lg:min-w-4xl xl:min-w-2xl 2xl:min-w-3xl max-sm:min-w-[300px] h-[400px] sm:h-[600px] object-cover shadow-2xl"
              />
            </div>
          </div>
          </div>
          <div className="bg_interval h-full from-[#90D1CA] to-[#393E46] dark:to-[#90D1CA] dark:from-[#393E46]">
            <div className="container mx-auto px-10 flex flex-col-reverse xl:flex-row w-full items-center justify-between gap-8 py-16 sm:py-30">
            <div className="space-y-5 max-xl:inline-flex flex-col items-center justify-center text-start">
              <h1 className="md:text-6xl font-bold max-xl:w-xl max-sm:w-auto text-4xl max-xl:text-center">The Smart Way to Share a Space</h1>
              <p className="text-base-content text-xl max-md:text-center">
                Everything’s easier with the right person by your side.
              </p>
              <div><button onClick={handleScroll} className="btn btn-primary">Get Started</button></div>
            </div>
            <div>
              <img
                src="img/hero-2.jpg"
                alt="Roommates matching"
                className="sm:min-w-xl md:min-w-2xl lg:min-w-4xl xl:min-w-2xl 2xl:min-w-3xl max-sm:min-w-[300px] h-[400px] sm:h-[600px] object-cover object-top shadow-2xl"
              />
            </div>
          </div>
          </div>
          <div className="bg_interval h-full from-[#EFEEEA] to-[#273F4F] dark:to-[#EFEEEA] dark:from-[#273F4F]">
            <div className="container mx-auto px-10 flex flex-col-reverse xl:flex-row w-full items-center justify-between gap-8 py-16 sm:py-30">
            <div className="space-y-5 max-xl:inline-flex flex-col items-center justify-center text-start">
              <h1 className="md:text-6xl font-bold max-xl:w-xl max-sm:w-auto text-4xl max-xl:text-center">Roommate Hunting Made Easy for You</h1>
              <p className="text-base-content text-xl max-md:text-center">
                You focus on living — we’ll find who to share it with.
              </p>
              <div><button onClick={handleScroll} className="btn btn-primary">Get Started</button></div>
            </div>
            <div>
              <img
                src="img/hero-4.jpg"
                alt="Roommates matching"
                className="sm:min-w-xl md:min-w-2xl lg:min-w-4xl xl:min-w-2xl 2xl:min-w-3xl max-sm:min-w-[300px] h-[400px] sm:h-[600px] object-cover object-top shadow-2xl"
              />
            </div>
          </div>
          </div>
          <div className="bg_interval h-full from-[#F1EFEC] to-[#604652] dark:to-[#F1EFEC] dark:from-[#604652]">
            <div className="container mx-auto px-10 flex flex-col-reverse xl:flex-row w-full items-center justify-between gap-8 py-16 sm:py-30">
            <div className="space-y-5 max-xl:inline-flex flex-col items-center justify-center text-start">
              <h1 className="md:text-6xl font-bold max-xl:w-xl max-sm:w-auto text-4xl max-xl:text-center">Making Roommate Smart & Simple</h1>
              <p className="text-base-content text-xl max-md:text-center">
                No stress, no guessing — just real roommate matches.
              </p>
              <div><button onClick={handleScroll} className="btn btn-primary">Get Started</button></div>
            </div>
            <div>
              <img
                src="img/hero-3.webp"
                alt="Roommates matching"
                className="sm:min-w-xl md:min-w-2xl lg:min-w-4xl xl:min-w-2xl 2xl:min-w-3xl max-sm:min-w-[300px] h-[400px] sm:h-[600px] object-cover object-top shadow-2xl"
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