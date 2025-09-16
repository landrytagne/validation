import { Link } from "react-router-dom";
import "./Home.css"; // Styles si nécessaire

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/card">Card</Link>
      <Link to="/categories">Categories</Link>
      <Link to="/liker">Liker</Link>
      <Link to="/pages">Pages</Link>
      <Link to="/find">Find</Link>
      <Link to="/research">Research</Link>
      <Link to="/shop">Shop</Link>
    </nav>
  );
};

const Home = () => {
  return (
    <div className="home">
      <Navbar /> {/* La Navbar est ici */}
      <h1>Welcome to the Home Page</h1>
      {/* Autres éléments de la page d'accueil */}
    </div>
  );
};

export default Home;