import { Link, useLoaderData } from 'react-router';
import { FaArrowRight } from 'react-icons/fa6';
import { RiSlideshowView } from 'react-icons/ri';
import { FaEdit } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';

const MyListing = () => {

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
      <div className='container mx-auto px-5 pt-12 mb-28'>
        <h1 className='text-center text-3xl font-bold mb-10'>Available Rooms</h1>
        <div className="overflow-x-auto">
          <table className="table border border-base-300">
            {/* head */}
            <thead>
              <tr>
                <th className='text-center text-lg max-sm:p-1 max-sm:text-xs'>Title</th>
                <th className='text-center text-lg max-sm:p-3 max-sm:text-xs'>Availability</th>
                <th className='text-center text-lg max-sm:p-3 max-sm:text-xs max-lg:hidden'>Room Type</th>
                <th className='text-center text-lg max-sm:p-1 max-sm:text-xs max-md:hidden'>Rent</th>
                <th className='text-center text-lg max-sm:p-1 max-sm:text-xs'>Action</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post, i) =>
                <tr key={i} className="hover:bg-base-200">
                  <td className='lg:-center py-8 max-sm:p-2 sm:font-medium sm:text-lg'><span className=''>{i + 1}. </span><span>{post.title}</span><br /></td>
                  <td className='md:text-center capitalize py-8 max-sm:p-2'><span className={`badge ${post.availability === 'available' ? 'badge-success': 'badge-error'} badge-soft max-sm:px-2 max-sm:text-[10px]`}>{post.availability}</span></td>
                  <td className='md:text-center py-8 max-sm:p-2 max-lg:hidden'><span className='max-sm:px-2 text-base max-sm:text-[10px]'>{post.roomType}</span></td>
                  
                  <td className='md:text-center py-8 max-sm:p-2 max-md:hidden'>{post.rent} ৳</td>
                  <td className='md:text-center space-x-5 py-8 max-sm:p-2'>
                    <Link to={`/details/${post._id}`}
                      className='btn btn-primary btn-soft max-sm:h-5 px-1 sm:px-2 outline hover:text-white text-2xl'
                      ><button className='flex items-center gap-2'><RiSlideshowView /> </button></Link>
                      <Link to={`/update/${post._id}`}
                      className='btn btn-info btn-soft max-sm:h-5 px-1 sm:px-2 outline hover:text-white text-2xl'
                      ><button className='flex items-center gap-2'><FaEdit /> </button></Link>
                      <Link to={`/details/${post._id}`}
                      className='btn btn-error btn-soft max-sm:h-5 px-1 sm:px-2 outline hover:text-white text-2xl'
                      ><button className='flex items-center gap-2'><MdDelete /> </button></Link>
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

export default MyListing;