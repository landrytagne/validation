import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Layout from "./components/Layout/Layout.jsx";
import Home from "./Page/Home/Home.jsx";
import Shop from "./Page/Shop/Shop.jsx";
import Cart from "./Page/Cart/Cart.jsx";
import Categories from "./Page/Categories/Categories.jsx";
import Liker from "./Page/Liker/Liker.jsx";
import Pages from "./Page/Pages /Pages.jsx";
import QuickFind from "./Page/QuickFind/QuickFind.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,

    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/Shop",
        element: <Shop />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/Categories",
        element: <Categories />,
      },
      {
        path: "/Likers",
        element: <Liker />,
      },
      {
        path: "/Pages",
        element: <Pages />,
      },
      {
        path: "/QuickFinder",
        element: <QuickFind />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
