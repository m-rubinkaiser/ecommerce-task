import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="shadow-xl inset-shadow-black">
      <nav className="container mx-auto flex justify-between items-center p-4 relative">
        <h1 className="text-xl font-bold cursor-pointer" onClick={() => navigate("/")}>
          ecommerce
        </h1>
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <i className="fa fa-bars"></i>
        </button>
        <div
          className={`flex flex-col md:flex-row gap-4 items-center ${
            open ? "flex" : "hidden"
          } md:flex absolute md:static top-16 left-0 w-full md:w-auto bg-white md:bg-transparent p-4 md:p-0 z-10`}
        >
          <i onClick={() => navigate("/cart")} className="fa-solid fa fa-shopping-cart"></i>
          <p className="cursor-pointer" >description</p>
          <p className="cursor-pointer" onClick={() => navigate("/")}>products</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
            Login
          </button>
        </div>
      </nav>
    </header>
  );
}