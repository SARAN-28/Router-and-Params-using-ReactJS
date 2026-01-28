import { BrowserRouter, Routes, Route } from "react-router-dom";
import Products from "./router/Products";       
import ProductDetails from "./router/ProductDetails";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
