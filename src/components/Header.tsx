import { Link, NavLink } from "react-router";
import { BookOpen } from "lucide-react";
import { MAX_LOANS, useLoans } from "../context/LoansContext";

const Header = () => {
    const { loanIds } = useLoans()

    return (
        <header className="bg-blue-500 text-white">
            <div className="max-w-3xl mx-auto p-4 flex items-center justify-between gap-4">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl">
                    <BookOpen /> Biblioteca di classe
                </Link>
                <nav className="flex items-center gap-6">
                    <NavLink to="/" className="hover:underline">Libri</NavLink>
                    <NavLink to="/books/new" className="hover:underline">Aggiungi</NavLink>
                    <span className="bg-white text-blue-600 rounded-full px-3 py-1 font-semibold">
                        In prestito: {loanIds.length} su {MAX_LOANS}
                    </span>
                </nav>
            </div>
        </header>
    )
}

export default Header
