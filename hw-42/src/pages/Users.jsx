import { useEffect, useState } from "react";
import { Link } from "react-router";

const Users = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const getUsers = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setUsers(data);
    };
    getUsers();
  }, []);
  return <h1>
    <ul>
        {users.map(user => {
            return <li><Link to={`${user.id}`}>{user.name}</Link> <span>{user.email}</span></li>
        })}
    </ul>
  </h1>;
};
export default Users;
