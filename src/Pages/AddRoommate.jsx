import React from 'react';

const AddRoommate = () => {

  const handleAddData = () => {
    
  }

  return (
    <section className='bg_add_light bg_add_dark py-10 min-h-screen'>
      <div className='container mx-auto'>
        <h1 className='text-center text-5xl font-black'>Add Your Roommate from Spaceshare</h1>
        <div className="bg-base-200 mt-10 p-5">
          <form onSubmit={handleAddData} className='grid grid-cols-2 gap-10'>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-lg">Title</legend>
              <input required name='title' type="text" className="input input-lg w-full" placeholder="e.g., Looking for a roommate in NYC" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-lg">Location</legend>
              <input required name='location' type="text" className="input input-lg w-full" placeholder="e.g., Level-4, 34, Awal Centre, Banani, Dhaka" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-lg">Rent Amount</legend>
              <input required name='rent' type="text" className="input input-lg w-full" placeholder="e.g., 4500" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-lg">Room Type</legend>
              <input required name='type' type="text" className="input input-lg w-full" placeholder="Single, Shared, etc." />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-lg">Lifestyle Preferences</legend>
              <input required name='lifestyle' type="text" className="input input-lg w-full" placeholder="Pets, Smoking, Night Owl, etc." />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-lg">Description</legend>
              <input required name='description' type="text" className="input input-lg w-full" placeholder="Description..others" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-lg">Contact Info</legend>
              <input required name='contact' type="text" className="input input-lg w-full" placeholder="e.g, 01234567898" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-lg">Availability </legend>
              <input required name='availability' type="text" className="input input-lg w-full" placeholder="available or not" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-lg">Name</legend>
              <input required name='name' type="text" className="input input-lg w-full" placeholder="e.g., arian" readOnly value="Arian" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-lg">Email</legend>
              <input required name='email' type="email" className="input input-lg w-full" placeholder="e.g., Level-4, 34, Awal Centre, Banani, Dhaka" value="arian2004feni@amail.com" readOnly />
            </fieldset>
            <input type="submit" value="add" className='input input-lg w-full col-span-2' />
          </form>
          
        </div>
      </div>
    </section>
  );
};

export default AddRoommate;