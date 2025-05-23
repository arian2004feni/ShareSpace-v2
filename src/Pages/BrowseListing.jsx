import React, { use } from 'react';
import { BsDatabaseFillExclamation } from 'react-icons/bs';
import { FaArrowRight } from 'react-icons/fa6';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from '../Context/AuthContext';

const BrowseListing = () => {


  const posts = useLoaderData();
  const {user} = use(AuthContext)

  // FOR TESTING
  // const posts = []
  return (
    <div className='bg-base-200'>
      <div className='container pb-10 mx-auto px-5 pt-12 mb-28'>
        {
          posts.length > 0 ?
          <div className="overflow-x-auto">
              <h1 className='text-center text-3xl font-bold mb-10'>Available Rooms</h1>
              <table className="table bg-base-100 border border-base-300">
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
                      <td className='md:text-center capitalize py-8 max-sm:p-2'><span className={`badge ${post.availability === 'available' ? 'badge-success' : 'badge-error'} badge-soft max-sm:px-2 max-sm:text-[10px]`}>{post.availability}</span></td>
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
            </div> :
            <div className='flex mt-10 flex-col items-center'>
              <div><BsDatabaseFillExclamation className='text-9xl' /></div>
              <h1 className="text-center text-6xl mt-12 mb-6">No Posts Found</h1>
              <p>{`There is no post available. you can add post ${user ? 'by go to add roommate page': 'but Login or create account first'}`}</p>
              {
                user ? 
                <Link to='/add_roommate'
                className="btn mt-8 bg-[#262962] border-[#262962] dark:bg-[#D9D69D] dark:text-[#262962] shadow-none text-white font-bold text-lg"
              >Add Roommate</Link> : ''
              }
            </div>
        }

      </div>
    </div>
  );

};

export default BrowseListing;