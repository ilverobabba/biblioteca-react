import { useState } from "react";
import { Link } from "react-router";
import { BookCheck, BookPlus, Loader2, Pencil, Trash2 } from "lucide-react";
import Button from "./Button";
import { useLoans } from "../context/LoansContext";
import type { Book } from "../types/book";
import { cn } from "../utils/cn";

type BookRowProps = {
    book: Book;
    onDelete: () => Promise<void>;
}

const BookRow = ({ book, onDelete }: BookRowProps) => {
    const { isLoaned, getBlockReason, borrow, giveBack } = useLoans()
    const [isDeleting, setIsDeleting] = useState(false)

    const loaned = isLoaned(book.id)
    // il motivo per cui NON si può prendere (null = si può prendere)
    const blockReason = loaned ? null : getBlockReason(book)

    async function handleDelete() {
        setIsDeleting(true)
        await onDelete()
        setIsDeleting(false)
    }

    return (
        <div className={cn(
            "rounded-2xl border border-gray-300 p-4",
            loaned && "border-blue-500 bg-blue-50",
        )}>
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="font-semibold">{book.title}</p>
                    <p className="opacity-60">{book.author} · {book.year} · {book.pages} pagine</p>
                    <p className="mt-1 flex gap-2 text-sm">
                        <span className={book.available ? "text-green-600" : "text-red-500"}>
                            {book.available ? 'Disponibile' : 'Non disponibile'}
                        </span>
                        {loaned && <span className="text-blue-600 font-semibold">· L'hai in prestito</span>}
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    {loaned ? (
                        <Button variant="secondary" onClick={() => giveBack(book.id)}>
                            <BookCheck size={18} /> Restituisci
                        </Button>
                    ) : (
                        <Button disabled={blockReason !== null} onClick={() => borrow(book)}>
                            <BookPlus size={18} /> Prendi
                        </Button>
                    )}
                    <Link to={`/books/${book.id}`} aria-label="Dettaglio e modifica">
                        <Button variant="secondary" className="px-3" tabIndex={-1}>
                            <Pencil size={18} />
                        </Button>
                    </Link>
                    <Button
                        variant="danger"
                        className="px-3"
                        aria-label="Elimina"
                        disabled={isDeleting}
                        onClick={handleDelete}
                    >
                        {isDeleting ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                    </Button>
                </div>
            </div>

            {/* se una regola impedisce il prestito, spiego il perché */}
            {blockReason && <p className="mt-2 text-sm text-red-500">{blockReason}</p>}
        </div>
    )
}

export default BookRow
