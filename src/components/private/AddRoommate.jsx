import { use } from "react";
import { AuthContext } from "../../Context/AuthContext";

const AddRoommate = () => {

  const { user } = use(AuthContext)



  const handleAddData = (e) => {
    e.preventDefault();

    const target = e.target;
    const form = new FormData(target);
    const formData = Object.fromEntries(form.entries())
    const likeCount = 0;
    const roomData = { ...formData, likeCount }
    console.log(roomData);

    fetch('http://localhost:3000/to-let', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(roomData)
    })
      .then(res => res.json())
      .then(data => {
        if (data.insertedId) {
          alert('successful')
        }
      })
  }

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
    <section className='gradient_bg py-10 min-h-screen'>
      <div className='container mx-auto'>
        <h1 className='text-center text-5xl font-black'>Add Sublet / To-let to Spaceshare</h1>
        <form onSubmit={handleAddData} className='bg-base-300 dark:bg-[#579BB1] mt-10 grid grid-cols-2 gap-20 p-10'>

          <div className="space-y-8">
            <label className="floating-label">
              <span>Title</span>
              <input required type="text" name='title' placeholder="Title" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span>Description</span>
              <input required type="text" name='description' placeholder="Description" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span>Rent Amount</span>
              <input required type="number" name='rent' placeholder="Rent Amount" className="input input-xl input_dark input_light" />
            </label>
            {/* <label className="floating-label">
              <span>Room Type</span>
              <input required type="text" name='roomType' placeholder="Room Type" className="input input-xl input_dark input_light" />
            </label> */}
            <label className="select select-xl pl-3! input_dark input_light">
              {/* <label className="label border-r-0!">Availability</label> */}
              <select required name="availability" defaultValue=''>
                <option value='' disabled={true}>Availability :</option>
                <option value='available'>Available</option>
                <option value='not available'>Not Available</option>
              </select>
            </label>
            <label className="select select-xl pl-3! input_dark input_light">
              {/* <label className="label border-r-0!">Availability</label> */}
              <select required name="roomType" defaultValue=''>
                <option value='' disabled={true}>Room Type :</option>
                <option value='single'>Single</option>
                <option value='shared'>Shared</option>
              </select>
            </label>
          </div>

          <div className="space-y-8">
            <label className="floating-label">
              <span>Lifestyle Preferences</span>
              <input required type="text" name='lifestyle' placeholder="Lifestyle Preferences" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              {/* <span>Name </span> */}
              <input required type="text" name='name' placeholder="Name" readOnly value={user?.displayName} className="input focus:outline-none focus:border-b-2! input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              {/* <span>Email </span> */}
              <input required type="email" name='email' placeholder="Email" readOnly value={user?.email} className="input focus:outline-none focus:border-b-2! input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span>Location</span>
              <input required type="text" name='location' placeholder="Location" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span>Contact</span>
              <input required type="tel" name='contact' placeholder="Contact" className="input input-xl input_dark input_light" />
            </label>
          </div>
          <input type="submit" value="Add me" className='btn w-full btn-xl rounded-4xl btn-accent px-8 col-span-2' />




        </form>
      </div>
    </section>
  );
};

export default AddRoommate;