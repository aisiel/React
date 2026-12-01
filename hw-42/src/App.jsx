import { Routes, Route, Link, NavLink } from "react-router";
import Users from "./pages/Users";
import Home from "./pages/Home";
import Contacts from "./pages/Contacts";
import NotFound from "./pages/NotFound";
import UserDetails from "./pages/UserDetails";

function App() {
  return (
    <div>
      <header>Header</header>
      <Link to="/">Logo</Link>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/users">User page</NavLink>
        <NavLink to="/contacts">Contacts</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/users/:id" element={<UserDetails/>}/>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
