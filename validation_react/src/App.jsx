import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Home from "./components/Home/Home";
import Card from "./components/Card/Card";
import Categories from "./components/Categories/Categories";
import Liker from "./components/Liker/Liker";
import Pages from "./components/Pages/Pages";
import Find from "./components/Find/Find";
import Research from "./components/Research/Research";
import Shop from "./components/Shop/Shop";

// Layout principal (inclut Navbar via Home)
const MainLayout = () => {
  return (
    <div className="app">
      <Home /> {/* Home contient la Navbar */}
      <Outlet /> {/* Contenu dynamique des autres pages */}
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> }, // Page par défaut (Home)
      { path: "card", element: <Card /> },
      { path: "categories", element: <Categories /> },
      { path: "liker", element: <Liker /> },
      { path: "pages", element: <Pages /> },
      { path: "find", element: <Find /> },
      { path: "research", element: <Research /> },
      { path: "shop", element: <Shop /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}