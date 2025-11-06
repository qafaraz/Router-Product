import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ProductDetails() {
    const { id } = useParams();
    const [data, setData] = useState({});

    useEffect(() => {
        axios
            .get(`https://68ee8aa1df2025af78040cde.mockapi.io/product/${id}`)
            .then((res) => setData(res.data));
    }, [id]);

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6 py-16">
            <div className="bg-white p-8 rounded-2xl shadow-lg max-w-xl w-full">

                <img
                    src={data.image}
                    alt={data.title}
                    className="w-full h-72 object-cover rounded-xl"
                />

                <h1 className="text-3xl font-semibold text-gray-900 mt-5">{data.title}</h1>

                <p className="text-gray-600 mt-3 leading-relaxed">{data.description}</p>

                <span className="inline-block mt-3 text-sm bg-gray-200 text-gray-700 px-3 py-1 rounded-lg">
                    {data.category}
                </span>

                <p className="text-blue-600 font-bold text-3xl mt-5">${data.price}</p>

                {data.rating && (
                    <p className="text-gray-700 mt-2">
                        ⭐ {data.rating.rate} ({data.rating.count} rəy)
                    </p>
                )}

                <div className="mt-8 flex gap-4">

                    <Link
                        to="/product"
                        className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-3 rounded-lg font-medium text-center transition"
                    >
                        Geri qayit ←
                    </Link>
                </div>

            </div>
        </div>
    );
}

export default ProductDetails;
