import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <ul>
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/categories">Catégories</Link></li>
        <li><Link to="/card">Card</Link></li>
        <li><Link to="/pages">Pages</Link></li>
        <li><Link to="/quick-find">Quick Find</Link></li>
        <li><Link to="/liker">Liker</Link></li>
        <li><Link to="/shop">Shop</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;