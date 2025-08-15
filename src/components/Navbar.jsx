import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar bg-base-200 shadow-md">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost normal-case text-xl">Ingliz Tili darslariga</Link>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1">
          <li><Link to="/">Bosh sahifa</Link></li>
          <li><Link to="/lessons">Darslar</Link></li>
          <li><Link to="/games">O‘yinlar</Link></li>
        </ul>
      </div>
    </div>
  );
}
