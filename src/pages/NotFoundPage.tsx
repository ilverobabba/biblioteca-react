import { useEffect } from "react";
import NotFound from "../components/NotFound";

// la pagina per gli indirizzi che non esistono (es. /ciao)
const NotFoundPage = () => {
    useEffect(() => {
        document.title = "Pagina non trovata"
    }, [])

    return <NotFound message="Questa pagina non esiste." />
}

export default NotFoundPage
