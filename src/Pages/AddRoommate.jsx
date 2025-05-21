import React from 'react';

const AddRoommate = () => {

  const handleAddData = (e) => {
    e.preventDefault();

  }

  return (
    <section className='gradient_bg py-10 min-h-screen'>
      <div className='container mx-auto'>
        <h1 className='text-center text-5xl font-black'>Add Your Roommate from Spaceshare</h1>
        <form onSubmit={handleAddData} className='bg-base-300 dark:bg-[#579BB1] mt-10 grid grid-cols-2 gap-20 p-10'>
          <div className=''>
            <div className="p-5 space-y-8">
              
            <label className="floating-label">
              <span className=''>Title</span>
              <input type="text" name='title' placeholder="Title" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span className=''>Description</span>
              <input type="text" name='description' placeholder="Description" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span className=''>Availability</span>
              <input type="text" name='availability' placeholder="Availability" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span className=''>Rent Amount</span>
              <input type="number" name='amount' placeholder="Rent Amount" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span className=''>Room Type</span>
              <input type="text" name='type' placeholder="Room Type" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span className=''>Lifestyle Preferences</span>
              <input type="text" name='lifestyle' placeholder="Lifestyle Preferences" className="input input-xl input_dark input_light" />
            </label>
            </div>
          </div>
          <div className=''>
            <div className="p-5 pr-0 space-y-8">
              <label className="floating-label">
              <span className=''>Name </span>
              <input type="text" name='name' placeholder="Name" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span className=''>Email </span>
              <input type="email" name='email' placeholder="Email" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span className=''>Location</span>
              <input type="text" name='location' placeholder="Location" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span className=''>Contact</span>
              <input type="tel" name='contact' placeholder="Contact" className="input input-xl input_dark input_light" />
            </label>
            
            <input type="submit" value="Add me" className='btn w-full btn-xl rounded-4xl btn-accent px-8' />
            </div>
          </div>
          
        </form>
      </div>
    </section>
  );
};

export default AddRoommate;