import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Plus } from "lucide-react";
import BookRow from "../components/BookRow";
import Button from "../components/Button";
import Spinner from "../components/Spinner";
import { deleteBook, getBooks } from "../api/books";
import { useLoans } from "../context/LoansContext";
import type { Book } from "../types/book";

const HomePage = () => {
    const [books, setBooks] = useState<Book[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const { giveBack } = useLoans()

    useEffect(() => {
        document.title = "Biblioteca di classe"
        getBooks()
            .then(setBooks)
            .catch(() => setError('Non riesco a caricare i libri: controlla che json-server sia acceso'))
            .finally(() => setLoading(false))
    }, [])

    async function handleDelete(id: string) {
        setError('')
        try {
            await deleteBook(id)
            setBooks(prev => prev.filter(book => book.id !== id))
            // se il libro era in prestito, esce dai prestiti e libera un posto
            giveBack(id)
        } catch {
            setError('Eliminazione non riuscita: il libro non è stato eliminato')
        }
    }

    return (
        <>
            <div className="flex items-center justify-between mb-6">
                <h1 className="font-bold text-4xl">I libri</h1>
                <Link to="/books/new">
                    <Button><Plus size={18} /> Aggiungi libro</Button>
                </Link>
            </div>

            {error && <p className="text-red-500 mb-4">{error}</p>}

            {loading ? (
                <Spinner />
            ) : books.length === 0 && !error ? (
                <p>Non ci sono libri.</p>
            ) : (
                <div className="flex flex-col gap-4">
                    {books.map(book => (
                        <BookRow
                            key={book.id}
                            book={book}
                            onDelete={() => handleDelete(book.id)}
                        />
                    ))}
                </div>
            )}
        </>
    )
}

export default HomePage
