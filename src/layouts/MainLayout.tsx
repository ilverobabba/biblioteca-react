import { Outlet } from "react-router";
import Header from "../components/Header";

// l'intestazione sta qui, fuori dall'Outlet: così si vede su tutte le pagine
// e non viene ricreata quando si cambia pagina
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
