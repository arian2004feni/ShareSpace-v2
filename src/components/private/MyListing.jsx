import { Link, useLoaderData } from 'react-router';
import { FaArrowRight } from 'react-icons/fa6';
import { RiSlideshowView } from 'react-icons/ri';
import { FaEdit } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import { useState } from 'react';
import Swal from 'sweetalert2';
import { Tooltip } from 'react-tooltip';
import { BsDatabaseFillExclamation } from 'react-icons/bs';

const MyListing = () => {


  const initialPost = useLoaderData();
  const [posts, setPosts] = useState(initialPost)

  const handleDelete = id => {


    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Delete"
    }).then((result) => {
      if (result.isConfirmed) {


        fetch(`http://localhost:3000/to-let/id/${id}`, {
          method: 'DELETE'
        })
          .then(res => res.json())
          .then(data => {
            console.log(data);
            const remaining = posts.filter(p => p._id !== id);
            setPosts(remaining)
            Swal.fire({
              title: "Deleted!",
              icon: "success",
              showConfirmButton: false,
              timer: 1500
            });
          })


      }
    });


  }

  return (
    <div>
      <div className='container mx-auto px-5 pt-12 mb-28'>
        {
          posts.length > 0 ?
            <div className="overflow-x-auto">
              <h1 className='text-center text-3xl font-bold mb-10'>My Posts</h1>
              <table className="table border border-base-300">
                {/* head */}
                <thead>
                  <tr>
                    <th className='text-center text-lg max-sm:p-1 max-sm:text-xs'>Title</th>
                    <th className='text-center text-lg max-sm:p-3 max-sm:text-xs max-[400px]:hidden'>Availability</th>
                    <th className='text-center text-lg max-sm:p-3 max-sm:text-xs max-lg:hidden'>Room Type</th>
                    <th className='text-center text-lg max-sm:p-1 max-sm:text-xs max-md:hidden'>Rent</th>
                    <th className='text-center text-lg max-sm:p-1 max-sm:text-xs'>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post, i) =>
                    <tr key={i} className="hover:bg-base-200">
                      <td
                        className='lg:-center py-8 max-sm:p-2 sm:font-medium sm:text-lg'
                      ><span className=''>{i + 1}. </span><span>{post.title} ({post.likeCount} like)</span><span className={`badge ${post.availability === 'available' ? 'badge-success' : 'badge-error'} badge-soft max-sm:px-2 max-sm:text-[10px] max-[400px]:block hidden`}>{post.availability}</span></td>
                      <td className='text-center capitalize py-8 max-[400px]:hidden max-sm:p-2'><span className={`badge ${post.availability === 'available' ? 'badge-success' : 'badge-error'} badge-soft max-sm:px-2 max-sm:text-[10px]`}>{post.availability}</span></td>
                      <td className='md:text-center py-8 max-sm:p-2 max-lg:hidden'><span className='max-sm:px-2 text-base max-sm:text-[10px]'>{post.roomType}</span></td>

                      <td className='md:text-center py-8 max-sm:p-2 max-md:hidden'>{post.rent} ৳</td>
                      <td className='text-center max-[400px]:space-y-3 space-x-3 md:space-x-5 py-8 max-sm:p-2'>
                        <Link to={`/details/${post._id}`}
                          className='btn btn-primary btn-soft max-md:h-5 sm:px-1 md:px-2 px-2 outline hover:text-white text-xl py-3 md:text-2xl'
                          data-tooltip-id="my-tooltip"
                          data-tooltip-content='View'
                          data-tooltip-place="top"
                        ><RiSlideshowView /></Link>
                        <Link to={`/update/${post._id}`}
                          data-tooltip-id="my-tooltip"
                          data-tooltip-content='Update'
                          data-tooltip-place="top"
                          className='btn btn-info btn-soft max-md:h-5 sm:px-1 md:px-2 px-2 outline hover:text-white text-xl py-3 md:text-2xl'
                        ><FaEdit /></Link>
                        <button
                          data-tooltip-id="my-tooltip"
                          data-tooltip-content='Delete'
                          data-tooltip-place="top"
                          onClick={() => handleDelete(post._id)}
                          className='btn btn-error btn-soft max-md:h-5 sm:px-1 md:px-2 px-2 outline hover:text-white text-xl py-3 md:text-2xl'
                        ><MdDelete /></button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div> :
            <div className='flex mt-10 flex-col items-center'>
              <div><BsDatabaseFillExclamation className='text-9xl' /></div>
              <h1 className="text-center text-6xl mt-12 mb-6">No Posts Found</h1>
              <p>There is no post available. you can add post by go to add roommate page</p>
              <Link to='/add_roommate'
                className="btn mt-8 bg-[#262962] border-[#262962] dark:bg-[#D9D69D] dark:text-[#262962] shadow-none text-white font-bold text-lg"
              >Add Roommate</Link>
            </div>
        }
      </div>
      <Tooltip id="my-tooltip" className='z-50 dark:bg-white! dark:text-black!' />
    </div>
  );

};

export default MyListing;