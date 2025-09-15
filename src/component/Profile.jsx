import React,{useContext} from 'react'
import UserContext from '../context/UserContext';
function Profile() {
  const { user } = useContext(UserContext);
  if (!user) {
    return <h1>Please login to view profile</h1>;
  }
    return (
      <div>
        <h1>Profile Page</h1>
        <p>Name: {user.name}</p>
        <p>Password: {user.password}</p>
      </div>
    ); 
}
export default Profile;