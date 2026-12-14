import { Outlet } from "react-router";
import Header from "../components/Header";


const MainLayout = () => {
    return (
        <>
            <Header />
            <main className="max-w-3xl mx-auto p-6">
                <Outlet />
            </main>
        </>
    )
}

export default MainLayout
