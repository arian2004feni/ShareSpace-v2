import { use } from "react";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../../Context/AuthContext";

const Update = () => {

  const { user } = use(AuthContext)
  const post = useLoaderData();
  // console.log(post.likeCount);
  const navigate = useNavigate();



  const handleUpdateData = (e) => {
    e.preventDefault();

    const target = e.target;
    const form = new FormData(target);
    const formData = Object.fromEntries(form.entries())
    const likeCount = post.likeCount;
    const roomData = { ...formData, likeCount }
    // console.log(roomData);

    fetch(`https://share-space-server.vercel.app/to-let/id/${post._id}`, {
      method: 'PUT',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(roomData)
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        if (data.modifiedCount) {
          Swal.fire({
            icon: "success",
            title: "Successfully Updated the post",
            showConfirmButton: false,
            timer: 1500
          });
          setTimeout(()=>{
            navigate(`/my-listing/${user.email}`)
          }, 500)
        
        } else {
          Swal.fire({
            icon: "error",
            title: "Please update your post",
            showConfirmButton: false,
            timer: 1500
          });
        }
      })
  }

  return (
    <section className='gradient_bg py-10 min-h-screen'>
      <div className='container mx-auto px-2 sm:px-8'>
        <h1 className='text-center text-3xl sm:text-5xl font-black'>Update Post</h1>
        <form onSubmit={handleUpdateData} className='bg-base-300 dark:bg-[#579BB1] mt-10 md:grid gap-10 lg:gap-20 p-5 sm:p-10'>

          <div className="space-y-8">
            <label className="floating-label">
              {/* <span>Title</span> */}
              <input defaultValue={post.title} required type="text" name='title' placeholder="Title" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              {/* <span>Description</span> */}
              <input defaultValue={post.description} required type="text" name='description' placeholder="Description" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              {/* <span>Rent Amount</span> */}
              <input defaultValue={post.rent} required type="number" name='rent' placeholder="Rent Amount" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label>
            {/* <label className="floating-label">
              <span>Room Type</span>
              <input required type="text" name='roomType' placeholder="Room Type" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label> */}
            <label className="select md:select-lg lg:select-xl pl-3! input_dark input_light">
              {/* <label className="label border-r-0!">Availability</label> */}
              <select required name="availability" defaultValue={post.availability} className="*:bg-base-100">
                <option value='' disabled={true}>Availability :</option>
                <option value='available'>Available</option>
                <option value='not available'>Not Available</option>
              </select>
            </label>
            <label className="select md:select-lg lg:select-xl pl-3! input_dark input_light">
              {/* <label className="label border-r-0!">Availability</label> */}
              <select required name="roomType" defaultValue={post.roomType} className="*:bg-base-100">
                <option value='' disabled={true}>Room Type :</option>
                <option value='single'>Single</option>
                <option value='shared'>Shared</option>
              </select>
            </label>
          </div>

          <div className="space-y-8">
            <label className="floating-label max-md:mt-8">
              {/* <span>Lifestyle Preferences</span> */}
              <input defaultValue={post.lifestyle} required type="text" name='lifestyle' placeholder="Lifestyle Preferences" className="input md:input-lg lg:input-xl input_dark input_light" />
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
              {/* <span>Location</span> */}
              <input defaultValue={post.location} required type="text" name='location' placeholder="Location" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label>
            <label className="floating-label">
              {/* <span>Contact</span> */}
              <input defaultValue={post.contact} required type="tel" name='contact' placeholder="Contact" className="input md:input-lg lg:input-xl input_dark input_light" />
            </label>
          </div>

          <input type="submit" value="Add me" className='btn col-span-2 w-full max-md:mt-8 md:btn-xl rounded-4xl btn-accent px-8' />

        </form>
      </div>
    </section>
  );
};

export default Update;