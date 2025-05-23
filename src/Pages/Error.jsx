import { Link } from 'react-router';
import errorBg from "/src/assets/error.jpg";

const Error = () => {
  return (
    <div className=''>
      <div className="navbar bg-gray-200 dark:bg-gray-600">
        <Link to='/' className="btn btn-ghost text-xl mx-auto">
          <img src='/img/logo.svg' alt="logo" className='h-10' />
        </Link>
      </div>
      <img src={errorBg} alt="ERROR" className='mx-auto w-lg' />
      <div className="flex mt-5">
        <Link to='/' className="btn btn-primary text-xl mx-auto">
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default Error;