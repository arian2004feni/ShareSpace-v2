import React, { use } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { AuthContext } from '../../Context/AuthContext';
import { updateProfile } from 'firebase/auth';
import Swal from 'sweetalert2';
import { getFirebaseAuthErrorMessage } from '../../getFirebaseAuthErrorMessage';

const SignIn = () => {
  const { createUser, googleSignIn, user, setLoading } = use(AuthContext);
  const navigate = useNavigate();

  const handleCreateUser = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (!user) {
      createUser(email, password)
        .then(res => {
          console.log(res);
          const userInfo = {
            displayName: name,
            photoURL: photo
          }
          updateProfile(res.user, userInfo)
            .then(() => {
              setLoading(false)
              navigate('/')
            })
            .catch(err => {
              setLoading(false)
              const message = getFirebaseAuthErrorMessage(err.code);
              Swal.fire({
                title: message,
                icon: "error",
                showConfirmButton: false,
                timer: 1500
              });
            })
        })
        .catch(err => {

          setLoading(false)
          const message = getFirebaseAuthErrorMessage(err.code);
          Swal.fire({
            title: message,
            icon: "error",
            showConfirmButton: false,
            timer: 1500
          });

        })
    }
  }

  const googleLogIn = () => {
    if (!user) {
      googleSignIn()
        .then(res => {
          setLoading(false)
          navigate('/')
          console.log('google', res);
        })
        .catch(err => {
          setLoading(false)
          const message = getFirebaseAuthErrorMessage(err.code);
          Swal.fire({
            title: message,
            icon: "error",
            showConfirmButton: false,
            timer: 1500
          });
        })
    }
  }

  if (user) {
    return <Navigate to={'/'} />
  }

  return (
    <section className='bg_add_light bg_add_dark min-h-screen grid items-center'>
      <div className='container mx-auto grid lg:grid-cols-2 py-10'>
        <div className='bg-[#222831] dark:bg-[#DFD3C3] flex flex-col justify-center items-center py-10'>
          <img src="img/logo.svg" alt="logo" className='p-3 h-20 dark:invert-0 invert rounded-4xl' />
          <h3 className='text-white dark:text-black my-5 text-3xl sm:text-5xl font-bold'>Don't waste you time</h3>
          <p className='text-white/60 dark:text-black text-lg sm:text-2xl md:w-lg mb-10 text-center'>Sign In with social links are easy and most recommended</p>
          {/* Google */}
          <button onClick={googleLogIn} className="btn bg-white text-black relative border-[#e5e5e5] sm:w-md xl:w-lg sm:btn-lg sm:btn-xl">
            <svg aria-label="Google logo" className='size-10 sm:absolute left-4' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
            Sign in with Google
          </button>
        </div>
        <div className='bg-[#DFD3C3] dark:bg-[#222831] p-8 md:p-20'>
          <h2 className='text-4xl md:text-6xl font-semibold'>Create your account</h2>
          <p className='md:text-2xl sm:text-lg my-4 md:my-8'>Before you get started, you must login or register if you don't already have an account.</p>
          <form onSubmit={handleCreateUser} className='space-y-4 mb-4'>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base sm:text-lg md:text-xl">Username</legend>
              <input required name='name' type="text" className="input sm:input-lg md:input-xl w-full" placeholder="Enter your username" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base sm:text-lg md:text-xl">PhotoURL</legend>
              <input required name='photo' type="text" className="input sm:input-lg md:input-xl w-full" placeholder="Enter your photo URL" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base sm:text-lg md:text-xl">Email</legend>
              <input required name='email' type="email" className="input sm:input-lg md:input-xl w-full" placeholder="Enter your email address" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base sm:text-lg md:text-xl">Password</legend>
              <input required minLength="6"
                pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}"
                title="Must be at least 6 characters, including lowercase and uppercase letter"
                name='password' type="password"
                className="input sm:input-lg md:input-xl w-full" placeholder="Enter your password" />
            </fieldset>
            <input type="submit" value="Create my account" className='btn sm:btn-lg md:btn-xl btn-block bg-[#222831] text-white dark:bg-[#DFD3C3] dark:text-[#222831] px-10 col-span-2' />
          </form>
          <Link to='/login' className='text-xl font-bold mt-4'>Already have an account?</Link>
        </div>
      </div>
    </section>
  );
};

export default SignIn;