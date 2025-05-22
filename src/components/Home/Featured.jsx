import React from 'react';
import { FaArrowRight, FaDollarSign, FaLocationDot } from 'react-icons/fa6';
import { IoMdHome } from 'react-icons/io';
import { IoHomeSharp } from 'react-icons/io5';
import { MdAttachMoney, MdVerified } from 'react-icons/md';
import { Link } from 'react-router';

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

const Featured = ({ posts }) => {

  const available = posts.filter(p => p.availability == "available")

  // console.log(posts);
  return (
    <section className='py-20 bg-base-300'>
      <div className="container mx-auto">
        <h1 className='text-center text-4xl'>Looking for your ideal roommate?</h1>
        <p className='text-center w-4xl text-lg mx-auto my-5'>Looking for a new place to call home? Browse a wide range of available rooms and shared spaces suited to your lifestyle and budget.Start your journey today and find the perfect space to match your needs!</p>

        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-10">
          {
            available.map(p => <div key={p._id} className='bg-base-100 rounded-2xl p-5 space-y-2'>
              <h3 className='text-2xl flex items-center gap-2 font-bold'>{p.title.length > 32 ? p.title.substring(0, 32) + '...' : p.title}</h3>
              <p className='flex items-center gap-2 text-xl'><FaLocationDot /> {p.location}</p>
              <p className='flex items-center gap-2 text-lg'><FaDollarSign className='font-bold' /> {p.rent}</p>
              <p className='flex items-center gap-2 text-lg'><IoHomeSharp />{p.roomType}</p>
              <div className="flex justify-end">
                <Link to={`/details/${p._id}`} className="btn btn-lg">See More <FaArrowRight /> </Link>
              </div>
            </div>)
          }
        </div>

      </div>
    </section>
  );
};

export default Featured;