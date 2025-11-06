import { createBrowserRouter } from "react-router";
import HomeLayout from "../layout/homeLayout/homeLayout";
import Home from "../pages/home/home";
import Product from "../pages/product/product";
import Services from "../pages/services/services";
import ProductDetails from "../pages/product/productDetails";
import About from "../pages/about/about";
import Contact from "../pages/contact/contact";
import NotFound from "../layout/notFound";

const router = createBrowserRouter([
    {
        path: "/", element: <HomeLayout />,
        children: [
            { index: true, element: <Home /> },
            { path: "services", element: <Services /> },
            { path: "about", element: <About /> },
            { path: "contact", element: <Contact /> },
            { path: "product", element: <Product /> },
            { path: "product/:id", element: <ProductDetails /> }
        ]
    },
    {
        path: "*", element: <NotFound />
    }
])
export { router }