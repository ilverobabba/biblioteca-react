import { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";
import BookForm from "../components/BookForm";
import Button from "../components/Button";
import { createBook } from "../api/books";
import type { BookFormValues } from "../types/book";

// il genere si sceglie solo nel livello medio: per ora i libri nuovi
// partono con il primo genere ("1" = Romanzo)
const DEFAULT_GENRE_ID = "1"

const NewBookPage = () => {
    const navigate = useNavigate()

    useEffect(() => {
        document.title = "Nuovo libro | Biblioteca di classe"
    }, [])

    async function handleSubmit(values: BookFormValues) {
        // un libro nuovo è disponibile; l'id lo crea json-server
        await createBook({ ...values, available: true, genreId: DEFAULT_GENRE_ID })
        navigate('/')
    }

    return (
        <>
            <div className="flex items-center gap-3 mb-6">
                <Link to="/" aria-label="Torna alla lista">
                    <Button variant="secondary" className="px-3" tabIndex={-1}><ArrowLeft /></Button>
                </Link>
                <h1 className="font-bold text-4xl">Aggiungi libro</h1>
            </div>
            <BookForm onSubmit={handleSubmit} />
        </>
    )
}

export default NewBookPage
