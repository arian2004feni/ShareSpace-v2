import { FaCheckToSlot, FaHouseMedicalCircleXmark } from 'react-icons/fa6';
import { HiArrowLeft } from 'react-icons/hi';
import { Link, useLoaderData } from 'react-router';

const Details = () => {
  const post = useLoaderData()
  /*
  {
    "_id": "682e50458fcb67eb847b4e1e",
    "title": "Room available near Dhanmondi 27",
    "location": "Dhanmondi, Dhaka",
    "rent": 8500,
    "roomType": "Single",
    "lifestyle": "No Smoking, Pets Allowed",
    "description": "Barir kachhe bus stop, porashona friendly environment. Room ta onek boro ebong alo asey sobsomoy.",
    "contact": "01711111111",
    "likeCount": 0,
    "availability": "available",
    "email": "tanvir.dhaka@example.com",
    "name": "Tanvir Hossain"
  }
*/

  return (
    <section className="">
      <div className="pt-12 mb-28">
        <div className="container mx-auto px-2 sm:px-8">
          <Link to='/' className="inline-flex sm:mb-12 mb-6 items-center text-xl sm:text-3xl gap-2"><HiArrowLeft /> Back to home</Link>
          <div className="bg-base-300 grid lg:grid-cols-2 items-center justify-around gap-10 rounded-md 2xl:p-18 p-6 sm:p-10">
            <div>
              <img src='/img/details.jpg' onError={(e) => { e.target.src = 'https://i.ibb.co/zHN36J7y/not-found-coffee.png'; }} alt={post.name} className='' />
            </div>
            <div className='text-lg space-y-2'>
              <h3 className='sm:mb-5'><span className='font-bold text-2xl sm:text-4xl'>{post.title}</span></h3>
              <p>
                <span className='font-bold text-lg sm:text-2xl'>BDT {post.rent} ৳</span>
              </p>
              <p className="flex sm:text-xl items-center gap-2">
                {
                  post.availability === "available" ?
                    <FaCheckToSlot className='text-green-600 text-2xl' /> :
                    <FaHouseMedicalCircleXmark className='text-red-600 text-2xl' />
                }
                <span className='font-bold capitalize'>{post.availability}</span>
              </p>

              <p className='mb-10'>
                <span className='sm:text-xl'>{post.location}</span>
              </p>

              <h3 className='font-black text-xl sm:text-2xl'>Details:</h3>
              <p><span className='font-bold'></span> {post.description}</p>
              <p>
                <span><span className='font-bold'>Room type:</span> {post.roomType}</span>
              </p>
              <p className='mb-10'><span className='font-bold'>Lifestyle:</span> {post.lifestyle}</p>

              <p><span className='font-bold'>Name:</span> {post.name}</p>
              <p><span className='font-bold'>Email:</span> {post.email}</p>
              <p><span className='font-bold'>Contact:</span> {post.contact}</p>
              <div className="flex ml-auto gap-3">
                {/* <Link to={`/update-coffee/${_id}`} className="flex justify-end btn p-2 rounded-lg bg-btn-edit text-white"><BiSolidEdit className='' /> Update</Link> */}
                {/* <button onClick={() => handleDelete(_id)} className="flex justify-end btn p-2 rounded-lg bg-btn-delete text-white"><FaRegTrashAlt className='' /> Delete</button> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Details;