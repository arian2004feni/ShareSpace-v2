import { use } from "react";
import { AuthContext } from "../../Context/AuthContext";

const AddRoommate = () => {

  const {user} = use(AuthContext)



  const handleAddData = (e) => {
    e.preventDefault();

    // const form = e.target;
    // const formData = new FormData(form);
    // const roomData = Object.fromEntries(formData.entries())
    const roomData = {
    title: "Looking for a roommate in NYC",
    location: "New York City, NY",
    rent: 1200,
    roomType: "Single",
    lifestyle: "No pets, Non-smoker, Early riser",
    description: "Looking for a clean and quiet roommate in Manhattan.",
    contact: "123-456-7890",
    availability: "available",
    email: user.email,
    name: user.displayName,
  }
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

  return (
    <section className='gradient_bg py-10 min-h-screen'>
      <div className='container mx-auto'>
        <h1 className='text-center text-5xl font-black'>Add Sublet / To-let to Spaceshare</h1>
        <form onSubmit={handleAddData} className='bg-base-300 dark:bg-[#579BB1] mt-10 grid grid-cols-2 gap-20 p-10'>

          <div className="space-y-8">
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
              <span>Availability</span>
              <input required type="text" name='availability' placeholder="Availability" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span>Contact</span>
              <input required type="tel" name='contact' placeholder="Contact" className="input input-xl input_dark input_light" />
            </label>
          </div>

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
              <input required type="number" name='amount' placeholder="Rent Amount" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span>Room Type</span>
              <input required type="text" name='type' placeholder="Room Type" className="input input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span>Lifestyle Preferences</span>
              <input required type="text" name='lifestyle' placeholder="Lifestyle Preferences" className="input input-xl input_dark input_light" />
            </label>
            <input type="submit" value="Add me" className='btn w-full btn-xl rounded-4xl btn-accent px-8' />
          </div>


        </form>
      </div>
    </section>
  );
};

export default AddRoommate;