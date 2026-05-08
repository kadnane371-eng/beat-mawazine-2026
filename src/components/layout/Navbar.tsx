import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex gap-6 p-6 bg-black text-white">
      <NavLink to="/">Accueil</NavLink>

      <NavLink to="/programme">Programme</NavLink>

      <NavLink to="/planning">Planning</NavLink>

      <NavLink to="/passeport">Passeport</NavLink>
    </nav>
  );
}