import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { ProductContext } from "../produtContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { data } = useContext(ProductContext);
  const [cartProducts, setCartProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/carts/1")
      .then((res) => {
        setCartItems(res.data.products); 
        const productIds = res.data.products.map((p) => p.productId);
        const filtered = data.filter((item) => productIds.includes(item.id));
        setCartProducts(filtered);
      })
      .catch((err) => console.log(err));
  }, [data]);

  const getQuantity = (productId) => {
    const item = cartItems.find((p) => p.productId === productId);
    return item ? item.quantity : 0;
  };

  function deleteCart(id){
    axios.delete(`https://fakestoreapi.com/carts/${id}`)
    .then(Response=>{
      console.log(Response)
    })
    .catch(error=>{
      console.log(error)
    })
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>
      {cartProducts.length === 0 ? (
        <p>No products in cart.</p>
      ) : (
        <ul className="space-y-4">
          {cartProducts.map((product) => (
            <li
              key={product.id}
              className="border rounded-lg p-4 flex items-center gap-4 cursor-pointer"
            >
              <img
                onClick={() => navigate(`/details/${product.id}`)}
                src={product.image}
                alt={product.title}
                className="w-16 h-16 object-contain"
              />
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold">{product.title}</h3>
                <p className="text-green-600 font-bold">₹{product.price}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button className="bg-green-400 h-8 w-8 rounded-[10px]">
                    +
                  </button>
                  <p>{getQuantity(product.id)}</p>
                  <button className="bg-red-400 h-8 w-8 rounded-[10px]">
                    -
                  </button>
                </div>
                <button onClick={()=>deleteCart(product.id)} className="bg-red-400 h-8 w-20 rounded-[10px]">
                    delete
                  </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
