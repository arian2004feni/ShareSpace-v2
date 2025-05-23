import React from 'react';
import login from '/public/login.json';
import services from '/public/services.json';
import mail from '/public/mail.json';
import Lottie from 'lottie-react';

const HowItWorks = () => {
  return (
    <div id='how-it-works'>
      <div className='container mx-auto px-5 py-20'>
        <div className='text-center'>
          <h2 className='text-3xl font-semibold mb-5'>How it works</h2>
          <p className='capitalize font-medium'>simple easy steps to follow, our UI is easy and simple</p>
        </div>
        <div className='md:mt-12'>
          <div className='md:flex items-center justify-around'>
            <div className='flex items-center justify-around flex-row-reverse lg:flex-row'>
              <Lottie className='sm:w-md md:w-xs lg:w-sm xl:w-lg 2xl:w-xl' animationData={login} loop={true} />
              {/* <img src="/src/assets/step-1.jpg" alt="step-1" className='w-lg' /> */}
              <p className='text-[180px] font-bold text-primary hidden lg:block'>1</p>
            </div>
            <div>
              <h3 className='uppercase text-base text-black/40 dark:text-white/40 font-semibold lato mb-3'>Step 1: Create your identity</h3>
              <h2 className='capitalize text-2xl sm:text-3xl font-bold inter mb-2'>Sign in or create your account</h2>
              <p className='text-black/80  dark:text-white/60 text-sm sm:text-base lg:w-md xl:w-xl'>To access our services, the first step is to establish your identity by signing in. This process ensures a secure and personalized experience, allowing you to take full advantage of the features we offer. By creating and verifying your identity, you can seamlessly engage with our platform and unlock exclusive benefits tailored to your needs.</p>
            </div>
          </div>
          <div className='md:flex items-center justify-around flex-row-reverse my-10 lg:my-0'>
            <div className='flex items-center justify-around flex-row-reverse'>
              <Lottie className='sm:w-md md:w-xs lg:w-sm xl:w-lg 2xl:w-xl' animationData={services} loop={true} />
              {/* <img src="/src/assets/step-2.jpg" alt="step-2" className='w-lg' /> */}
              <p className='text-[180px] font-bold text-primary hidden lg:block'>2</p>
            </div>
            <div>
              <h3 className='uppercase text-base text-black/40 dark:text-white/40 font-semibold lato mb-3'>Step 2: Find Your Perfect Roommate</h3>
              <h2 className='capitalize text-2xl sm:text-3xl font-bold inter mb-2'>Let Our Smart UI Guide You</h2>
              <p className='text-black/80  dark:text-white/60 text-sm sm:text-base lg:w-md xl:w-xl'>Once you've signed in, it's time to explore our platform's powerful features. Our intuitive and user-friendly interface is designed to guide you effortlessly, helping you discover posts that match your preferences. With seamless navigation, finding the right roommate becomes easier, allowing you to focus on what truly matters.</p>
            </div>
          </div>
          <div className='md:flex items-center justify-around'>
            <div className='flex items-center justify-around flex-row-reverse lg:flex-row'>
              <Lottie className='sm:w-md md:w-xs lg:w-sm xl:w-lg 2xl:w-xl' animationData={mail} loop={true} />
              {/* <img src="/src/assets/step-3.jpg" alt="step-3" className='w-lg' /> */}
              <p className='text-[180px] font-bold text-primary hidden lg:block'>3</p>
            </div>
            <div>
              <h3 className='uppercase text-base text-black/40 dark:text-white/40 font-semibold lato mb-3'>Step 3: Effortless Application</h3>
              <h2 className='capitalize text-2xl sm:text-3xl font-bold inter mb-2'>Secure Your Best Option</h2>
              <p className='text-black/80  dark:text-white/60 text-sm sm:text-base lg:w-md xl:w-xl'>After exploring our features and identifying the perfect fit, With a simplified application process, you can confidently contact your future room partner and take the next step toward your desired space. Our streamlined approach ensures efficiency, helping you move forward with ease and confidence.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;