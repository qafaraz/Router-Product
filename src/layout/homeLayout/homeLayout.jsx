import { Outlet } from "react-router"
import Navbar from "../../components/navbar/navbar"
import Footer from "../../components/footer/footer"

function HomeLayout() {
    return (
        <>
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    )
}

export default HomeLayout