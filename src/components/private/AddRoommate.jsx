import { use } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../../Context/AuthContext";

const AddRoommate = () => {

  const { user } = use(AuthContext);
  const navigate = useNavigate();



  const handleAddData = (e) => {
    e.preventDefault();

    const target = e.target;
    const form = new FormData(target);
    const formData = Object.fromEntries(form.entries())
    const likeCount = 0;
    const roomData = { ...formData, likeCount }
    console.log(roomData);

    fetch('https://share-space-server.vercel.app/to-let', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(roomData)
    })
      .then(res => res.json())
      .then(data => {
        if (data.insertedId) {
          Swal.fire({
            icon: "success",
            title: "Successfully Added the post",
            showConfirmButton: false,
            timer: 1500
          });
          setTimeout(() => {
            navigate(`/my-listing/${user.email}`)
          }, 500)
        }
      })
  }

  return (
    <section className='gradient_bg py-10 min-h-screen'>
      <div className='container mx-auto sm:px-8'>
        <h1 className='text-center text-2xl sm:text-3xl lg:text-5xl font-black'>Add Sublet / To-let to Spaceshare</h1>
        <form onSubmit={handleAddData} className='bg-base-300 dark:bg-[#579BB1] mt-10 md:grid gap-10 xl:gap-20 p-5 xl:p-10'>

          <div className="space-y-8">
            <label className="floating-label">
              <span>Title</span>
              <input required type="text" name='title' placeholder="Title" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span>Description</span>
              <input required type="text" name='description' placeholder="Description" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span>Rent Amount</span>
              <input required type="number" name='rent' placeholder="Rent Amount" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label>
            {/* <label className="floating-label">
              <span>Room Type</span>
              <input required type="text" name='roomType' placeholder="Room Type" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label> */}
            <label className="select md:select-lg lg:select-xl pl-3! input_dark input_light">
              {/* <label className="label border-r-0!">Availability</label> */}
              <select required name="availability" defaultValue='' className="*:bg-base-100">
                <option value='' disabled={true}>Availability :</option>
                <option value='available'>Available</option>
                <option value='not available'>Not Available</option>
              </select>
            </label>
            <label className="select md:select-lg lg:select-xl pl-3! input_dark input_light">
              {/* <label className="label border-r-0!">Availability</label> */}
              <select required name="roomType" defaultValue='' className="*:bg-base-100">
                <option value='' disabled={true}>Room Type :</option>
                <option value='single'>Single</option>
                <option value='shared'>Shared</option>
              </select>
            </label>
          </div>

          <div className="space-y-8">
            <label className="floating-label max-md:mt-8">
              <span>Lifestyle Preferences</span>
              <input required type="text" name='lifestyle' placeholder="Lifestyle Preferences" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              {/* <span>Name </span> */}
              <input required type="text" name='name' placeholder="Name" readOnly value={user?.displayName} className="input focus:outline-none focus:border-b-2! md:input-lg lg:input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              {/* <span>Email </span> */}
              <input required type="email" name='email' placeholder="Email" readOnly value={user?.email} className="input focus:outline-none focus:border-b-2! md:input-lg lg:input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span>Location</span>
              <input required type="text" name='location' placeholder="Location" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              <span>Contact</span>
              <input required type="number" name='contact' placeholder="Contact" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label>
          </div>
          <input type="submit" value="Add me" className='btn w-full max-sm:mt-8 lg:btn-lg xl:btn-xl rounded-4xl btn-accent px-8 col-span-2' />




        </form>
      </div>
    </section>
  );
};

export default AddRoommate;