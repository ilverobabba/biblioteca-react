import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import BookForm from "../components/BookForm";
import Button from "../components/Button";
import NotFound from "../components/NotFound";
import Spinner from "../components/Spinner";
import { getBook, updateBook } from "../api/books";
import { useLoans } from "../context/LoansContext";
import type { Book, BookFormValues } from "../types/book";

const BookPage = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const { isLoaned } = useLoans()

    const [book, setBook] = useState<Book>()
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        // se id cambia mentre la richiesta è in corso, ignoro la risposta vecchia
        let ignore = false

        getBook(id!)
            .then(data => {
                if (ignore) return
                setBook(data) // undefined se il libro non esiste
                document.title = data ? `${data.title} | Biblioteca di classe` : 'Libro non trovato'
            })
            .catch(() => {
                if (!ignore) setError('Non riesco a caricare il libro: controlla che json-server sia acceso')
            })
            .finally(() => {
                if (!ignore) setLoading(false)
            })

        // la funzione di "pulizia" parte quando id cambia o la pagina si chiude
        return () => {
            ignore = true
        }
    }, [id])

    async function handleSubmit(values: BookFormValues) {
        // il PUT sostituisce tutto il libro: parto dal libro intero così non perdo
        // available e genreId, e sovrascrivo solo i 4 campi del form
        await updateBook({ ...book!, ...values })
        navigate('/')
    }

    if (loading) {
        return <Spinner />
    }
    if (error) {
        return <p className="text-red-500">{error}</p>
    }
    if (!book) {
        return <NotFound message="Questo libro non esiste." />
    }

    return (
        <>
            <div className="flex items-center gap-3 mb-2">
                <Link to="/" aria-label="Torna alla lista">
                    <Button variant="secondary" className="px-3" tabIndex={-1}><ArrowLeft /></Button>
                </Link>
                <h1 className="font-bold text-4xl">{book.title}</h1>
            </div>
            <p className="opacity-60 mb-6">
                {book.author} · {book.year} · {book.pages} pagine ·{' '}
                {book.available ? 'Disponibile' : 'Non disponibile'}
                {isLoaned(book.id) && ' · L\'hai in prestito'}
            </p>

            <h2 className="font-semibold text-xl mb-4">Modifica</h2>
            <BookForm book={book} onSubmit={handleSubmit} />
        </>
    )
}

export default BookPage
