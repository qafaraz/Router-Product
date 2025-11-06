import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Product() {
    const [data, setData] = useState([]);
    useEffect(() => {
        axios
            .get("https://68ee8aa1df2025af78040cde.mockapi.io/product")
            .then((res) => setData(res.data));
    }, []);
    return (
        <div className="min-h-screen bg-gray-100 py-14 px-6">
            <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
                Məhsullar
            </h1>
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
                {data.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition text-center"
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-56 object-cover rounded-xl"
                        />

                        <h3 className="text-xl font-semibold mt-5 text-gray-900">
                            {item.title}
                        </h3>

                        <p className="text-gray-600 mt-2 line-clamp-2">
                            {item.description}
                        </p>

                        <p className="text-blue-600 font-bold text-xl mt-4">${item.price}</p>

                        <Link
                            to={`/product/${item.id}`}
                            className="block mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition font-medium"
                        >
                            Ətraflı bax →
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Product;
