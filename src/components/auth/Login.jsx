import React, { use } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Context/AuthContext';
import { getFirebaseAuthErrorMessage } from '../../getFirebaseAuthErrorMessage';
import Swal from 'sweetalert2';

const Login = () => {
  const { signInUser, googleSignIn, user, setLoading } = use(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();


  const handleSignIn = (e) => {
    e.preventDefault()
    const email = e.target.email.value;
    const password = e.target.password.value;

    signInUser(email, password)
      .then(res => {
        setLoading(false);
        console.log(location);
        navigate('/')
        console.log(res.user);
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

  const googleLogIn = () => {
    if (!user) {
      googleSignIn()
        .then(res => {
          setLoading(false)
          console.log('google', res);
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
    }
  }
  if (user) {
    return <Navigate to={'/'} />
  }
  return (

    <section className='bg_add_light bg_add_dark min-h-screen grid items-center'>
      <div className='container mx-auto grid lg:grid-cols-2'>
        <div className='bg-[#222831] dark:bg-[#DFD0B8] md:px-20 px-8 flex flex-col justify-center items-center max-lg:py-20'>
          <img src="img/logo.svg" alt="logo" className='p-3 h-20 dark:invert-0 invert rounded-4xl' />
          <h3 className='text-white dark:text-black my-5 text-5xl font-bold text-center'>Don't waste you time</h3>
          <p className='text-white/60 dark:text-black text-2xl md:w-lg mb-10 text-center'>Sign In with social links are easy and most recommended</p>
          {/* Google */}
          <button onClick={googleLogIn} className="btn bg-white text-black relative border-[#e5e5e5] w-full sm:w-sm xl:w-lg btn-xl">
            <svg aria-label="Google logo" className='size-10 sm:absolute left-4' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
            Login with Google
          </button>
        </div>
        <div className='bg-[#DFD0B8] dark:bg-[#222831] px-8 sm:px-20 lg:py-40 py-20'>
          <h2 className='sm:text-6xl text-3xl font-semibold'>Login</h2>
          <p className='sm:text-2xl my-4 sm:my-8'>Before you get started, you must login or register if you don't already have an account.</p>
          <form onSubmit={handleSignIn}>
            <fieldset className="fieldset">
              <legend className="fieldset-legend sm:text-xl">Email</legend>
              <input required name='email' type="email" className="input input-lg sm:input-xl w-full" placeholder="Enter your email address" />
            </fieldset>
            <fieldset className="fieldset">
              <p className="fieldset-legend sm:text-xl flex justify-between"><span>Password</span> <span>Forget password?</span></p>
              <input required minLength="6"
                pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}"
                title="Must be at least 6 characters, including lowercase and uppercase letter"
                name='password' type="password"
                className="input input-lg sm:input-xl w-full" placeholder="Enter your password" />
            </fieldset>
            <input type="submit" value="Login" className='btn btn-lg sm:btn-xl btn-block bg-[#222831] text-white dark:bg-[#DFD0B8] dark:text-[#222831] px-10 col-span-2 my-6' />
          </form>
          <Link to='/register' className='text-xl font-bold mt-4'>Create an account?</Link>
        </div>
      </div>
    </section>
  );
};

export default Login;