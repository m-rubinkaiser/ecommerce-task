import axios from "axios";
import { createContext, useEffect, useState } from "react";

const ProductContext = createContext(null);

export default function ProductProvider({ children }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        console.log(response);
        setData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  return (
    <ProductContext.Provider value={{ data, loading }}>
      {children}
    </ProductContext.Provider>
  );
}

export { ProductContext };
