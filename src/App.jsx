import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Product from "./pages/Product";
import ProductDetails from "./pages/ProductDetails";
import NotFound from "./pages/NotFound";



const App = () => {
  return (
    <>
      <nav className="flex gap-6 p-4 bg-orange-500 text-white">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "font-bold underline" : ""
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive ? "font-bold underline" : ""
        }
        >
          Products
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
        </>
  );
};

export default App;
