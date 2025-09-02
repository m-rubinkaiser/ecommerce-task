import { useContext, useState } from "react";
import { ProductContext } from "../produtContext";
import { useNavigate } from "react-router-dom";

export default function ProductPage() {
  const { data, loading } = useContext(ProductContext);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = data.slice(startIndex, startIndex + itemsPerPage);
  const navigate = useNavigate();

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


  return (
    <>
      {loading ? (
        <p className="text-center text-xl">Loading...</p>
      ) : (
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {currentItems.map((item, index) => (
              <div
                key={index}
                onClick={()=>navigate(`details/${item.id}`)}
                className=" rounded-2xl shadow-md p-4 flex flex-col items-center"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-32 h-32 object-contain mb-4"
                />
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <p className="text-green-600 font-bold">₹{item.price}</p>
                <p className="text-gray-600 text-sm mb-2">
                  {item.description.slice(0, 80)}...
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500">{renderStars(item.rating.rate)}</span>
                  <span className="text-gray-500 text-sm">
                    ({item.rating.count})
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center items-center mt-6 gap-4">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-gray-200 rounded-md disabled:opacity-50"
            >
              Prev
            </button>
            <span>
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-gray-200 rounded-md disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}
