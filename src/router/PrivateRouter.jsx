import React, { use } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import LoadingPage from '../Pages/LoadingPage';

const PrivateRouter = ({children}) => {
  const {user, loading} = use(AuthContext)
  const location = useLocation();
  console.log(location);

  if(loading){
    return;
  }

  if(!user){
    return <Navigate to='/login' state={location?.state}></Navigate>
  }

  return (children);
};

export default PrivateRouter;