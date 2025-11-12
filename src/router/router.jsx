import { createBrowserRouter } from "react-router-dom";
import Home from "../sections/Home/Home";
import Product from "../sections/Products/Product";
import LikedProducts from "../sections/Products/Like/Like";
import Contact from "../sections/Contact/Contact";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    index: true
  },
  {
    path: "/product",
    element: <Product />
  },
  {
    path: "/liked",
    element: <LikedProducts />
  },
  {
    path: "/contact",
    element: <Contact />
  },
])