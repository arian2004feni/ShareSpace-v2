import { FaArrowRight, FaDollarSign, FaLocationDot } from 'react-icons/fa6';
import { IoHomeSharp } from 'react-icons/io5';
import { Link } from 'react-router';

const Featured = ({ posts, nextSectionRef }) => {

  // const available = []
  const available = posts.filter(p => p.availability == "available")

  return (
    <section className='py-20 bg-base-200' ref={nextSectionRef}>
      <div className="container mx-auto px-8">
        <h1 className='text-center text-3xl sm:text-4xl font-bold'>Looking for your ideal roommate?</h1>
        <p className='text-center lg:w-4xl sm:text-lg mx-auto mt-5 mb-12'>Looking for a new place to call home? Browse a wide range of available rooms and shared spaces suited to your lifestyle and budget.Start your journey today and find the perfect space to match your needs!</p>

        {
          available.length > 0 ?
            <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-5 sm:gap-10">
              {
                available.map(p => <div key={p._id} className='bg-base-100 flex flex-col justify-between shadow hover:shadow-lg duration-200 rounded-2xl px-6 sm:px-8 py-8 space-y-2'>
                  <h3 className='text-xl sm:text-2xl flex items-center gap-2 font-bold'>{p.title}</h3>
                  <p className='flex items-center gap-2 text-lg sm:text-2xl font-bold'>৳ {p.rent}/month</p>
                  <p className='flex items-center gap-2 sm:text-xl'><FaLocationDot /> {p.location}</p>
                  <p className='flex items-center gap-2 sm:text-lg'><IoHomeSharp />{p.roomType}</p>
                  <p className='flex items-center gap-2 sm:text-lg'>
                    {p.description}
                  </p>
                  <Link to={`/details/${p._id}`} className="btn max-sm:btn-sm btn-primary btn-lg">See More <FaArrowRight /> </Link>
                </div>)
              }
            </div> :
            <div className='flex mt-10 flex-col items-center'>
              <p className='text-2xl'>There is no post available</p>
              
            </div>
        }

      </div>
    </section>
  );
};

export default Featured;