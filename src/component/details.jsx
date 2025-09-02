import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Details() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const param = useParams();

  const renderStars = (rate) => {
    const fullStars = Math.floor(rate);
    const emptyStars = 5 - fullStars;
    return (
      <>
        {"★".repeat(fullStars)}
        {"☆".repeat(emptyStars)}
      </>
    );
  };

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products/" + param.id)
      .then(response=> {
        setData(response.data);
        setLoading(false);
      })
      .catch(()=> {
        setLoading(false);
        alert("Error fetching product details");
      });
  }, [param.id]);

  function handleUpdate() {
    const cart = { userId: 1, products: [{ id: param.id }] };
    axios.post("https://fakestoreapi.com/carts", cart)
    .then(response=> {
    console.log(response);
  })
  .catch(error => {
    console.log(error);
  });
  }

  return (
    <>
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      {loading ? (
        <p className="text-xl font-semibold">Loading...</p>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl w-full flex flex-col md:flex-row gap-8">
          <img
            src={data.image}
            alt={data.title}
            className="w-64 h-64 object-contain mx-auto"
          />
          <div className="flex-1 flex flex-col gap-4">
            <h1 className="text-2xl font-bold">{data.title}</h1>
            <p className="text-sm text-gray-500">{data.category}</p>
            <p className="text-gray-700">{data.description}</p>
            <p className="text-green-600 text-xl font-bold">₹{data.price}</p>
            <div className="flex items-center gap-2">
              <span className="text-yellow-500 text-lg">{renderStars(data.rating.rate)}</span>
              <span className="text-gray-500 text-sm">({data.rating.count} reviews)</span>
            </div>
            <div className="flex gap-4 mt-4">
              <button onClick={handleUpdate} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Add to Cart
              </button>
              <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}