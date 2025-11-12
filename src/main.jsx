import { createRoot } from "react-dom/client";
import App from "./App.jsx";
// import { RouterProvider } from 'react-router-dom'
// import { router } from './router/router.jsx'
import { BrowserRouter } from "react-router-dom";
import { CategoryProvider } from "./components/context/CategoryContext.jsx";
import { AuthProvider } from "./components/context/AuthContext.jsx";
import { CartProvider } from "./components/context/CartContext.jsx";
// import { SearchProvider } from "./components/context/SearchContext.jsx";

createRoot(document.getElementById("root")).render(
  // <RouterProvider router={router} />
  <BrowserRouter>
    {/* <SearchProvider> */}
      <AuthProvider>
        <CategoryProvider>
        <CartProvider>
          <App/>
        </CartProvider>
      </CategoryProvider> 
      </AuthProvider>
    {/* </SearchProvider> */}
  </BrowserRouter>
);
