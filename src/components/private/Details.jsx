import { use, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { BiLike } from 'react-icons/bi';
import { FaCheckToSlot, FaHouseMedicalCircleXmark } from 'react-icons/fa6';
import { HiArrowLeft } from 'react-icons/hi';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from '../../Context/AuthContext';

const Details = () => {
  const post = useLoaderData();
  const { user } = use(AuthContext);
  // console.log(post.likeCount);
  const [like, setLike] = useState(post.likeCount);
  const [liked, setLiked] = useState(false)

  const likeMe = (id) => {

    if (post.email !== user.email) {

      fetch(`https://share-space-server.vercel.app/to-let/id/${id}`, {
        method: 'PATCH',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify({ likeCount: like })
      })
        .then(res => res.json())
        .then(data => {
          setLike(like + 1)
          setLiked(true)
          toast.success('Liked!')
        })
    } else {
      toast.error("it's your post")
    }
  }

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
              <h3><span className='font-bold text-2xl sm:text-4xl'>{post.title}</span></h3>
              <p className='sm:mb-5 font-bold text-xl'>{like} people are interested</p>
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

              <p>
                <span className='sm:text-xl'>{post.location}</span>
              </p>

              <h3 className='font-black text-xl sm:text-2xl'>Details:</h3>
              <p><span className='font-bold'></span> {post.description}</p>
              <p>
                <span><span className='font-bold'>Room type:</span> {post.roomType}</span>
              </p>
              <p className='mb-2'><span className='font-bold'>Lifestyle:</span> {post.lifestyle}</p>

              <p><span className='font-bold text-xl'>Name:</span> {post.name}</p>
              <p><span className='font-bold text-xl'>Email:</span> {post.email}</p>
              <button onClick={() => likeMe(post._id)} className='my-5 flex items-center text-2xl gap-2 btn btn-primary px-2'><BiLike className='text-4xl' /></button>
              {liked && <p><span className='font-bold text-xl'>Contact:</span> {post.contact}</p>}
              <Toaster/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Details;