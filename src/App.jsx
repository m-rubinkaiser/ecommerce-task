import "./App.css";
import Cart from "./component/cart";
import Details from "./component/details";
import Nav from "./component/nav";
import ProductPage from "./component/product";
import ProductProvider from "./produtContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <Nav></Nav>
        <Routes>
          <Route path="/" element={<ProductPage />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </ProductProvider>
  );
}

export default App;
