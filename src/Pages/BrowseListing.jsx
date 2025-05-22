import React from 'react';
import { FaArrowRight } from 'react-icons/fa6';
import { Link, useLoaderData } from 'react-router';

const BrowseListing = () => {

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
  
  const posts = useLoaderData();
  return (
    <div>
      <div className='container mx-auto px-5 mt-12 mb-28'>
        <h1 className='text-center text-3xl font-bold mb-10'>Available Rooms</h1>
        <div className="overflow-x-auto">
          <table className="table border border-base-300">
            {/* head */}
            <thead>
              <tr>
                <th className='text-center text-lg max-sm:p-1 max-sm:text-xs'>Title</th>
                <th className='text-center text-lg max-sm:p-3 max-sm:text-xs'>Availability</th>
                <th className='text-center text-lg max-sm:p-3 max-sm:text-xs max-lg:hidden'>Room Type</th>
                <th className='text-center text-lg max-sm:p-3 max-sm:text-xs max-xl:hidden'>Life style</th>
                <th className='text-center text-lg max-sm:p-1 max-sm:text-xs max-md:hidden'>Rent</th>
                <th className='text-center text-lg max-sm:p-1 max-sm:text-xs'>Details</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post, i) =>
                <tr key={i} className="hover:bg-base-200">
                  <td className='lg:-center py-8 max-sm:p-2 sm:font-medium sm:text-lg'><span className=''>{i + 1}. </span><span>{post.title}</span><br /></td>
                  <td className='md:text-center capitalize py-8 max-sm:p-2'><span className={`badge ${post.availability === 'available' ? 'badge-success': 'badge-error'} badge-soft max-sm:px-2 max-sm:text-[10px]`}>{post.availability}</span></td>
                  <td className='md:text-center py-8 max-sm:p-2 max-lg:hidden'><span className='max-sm:px-2 text-base max-sm:text-[10px]'>{post.roomType}</span></td>
                  <td className='md:text-center py-8 max-sm:p-2 max-xl:hidden'><span className='max-sm:px-2 max-sm:text-[10px]'>{post.lifestyle}</span></td>
                  <td className='md:text-center py-8 max-sm:p-2 max-md:hidden'>{post.rent} ৳</td>
                  <td className='md:text-center py-8 max-sm:p-2'>
                    <Link to={`/details/${post._id}`}
                      className='btn btn-info btn-soft max-sm:h-5 px-1 sm:px-4 outline hover:text-white btn-sm'
                      ><button className='flex items-center gap-2'>See More <FaArrowRight /> </button></Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

};

export default BrowseListing;