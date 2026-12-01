import { useEffect, useState } from "react";
import { useParams } from "react-router";

const UserDetails = () => {
  const params = useParams();
  const userId = params.userId
  const [user, setUsers] = useState({});
  useEffect(() => {
    const getUsers = async () => {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`);
      const data = await res.json();
      setUsers(data);
    };
    getUsers();
  }, [params.id]);
  return (
    <div>
      <h1>UserDetails</h1>
      <h2>Name:{user.name}</h2>
      <p>Email:{user.email}</p>
    </div>
  );
}
export default UserDetails;
