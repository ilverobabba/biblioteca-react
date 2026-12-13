import { createContext, use, useState, type ReactNode } from "react";
import type { Book } from "../types/book";

// il numero massimo di libri che si possono avere in prestito
export const MAX_LOANS = 3

type LoansContextType = {
    // gli id dei libri in prestito (salvo solo l'id, non tutto il libro)
    loanIds: string[];
    isLoaned: (id: string) => boolean;
    // se una regola impedisce il prestito torna il motivo, altrimenti null
    getBlockReason: (book: Book) => string | null;
    borrow: (book: Book) => void;
    giveBack: (id: string) => void;
}

const LoansContext = createContext<LoansContextType | undefined>(undefined);

type LoansProviderProps = {
    children: ReactNode;
}

const LoansProvider = ({ children }: LoansProviderProps) => {
    const [loanIds, setLoanIds] = useState<string[]>([])

    const isLoaned = (id: string) => loanIds.includes(id)

    // le due regole stanno qui, in un unico posto
    const getBlockReason = (book: Book) => {
        if (!book.available) {
            return 'Non disponibile: qualcun altro ha già questo libro'
        }
        if (loanIds.length >= MAX_LOANS) {
            return `Hai già ${MAX_LOANS} libri in prestito: restituiscine uno`
        }
        return null
    }

    const borrow = (book: Book) => {
        // controllo le regole anche qui, non mi fido solo del bottone disabilitato
        if (isLoaned(book.id) || getBlockReason(book)) {
            return
        }
        setLoanIds(prev => [...prev, book.id])
    }

    const giveBack = (id: string) => {
        setLoanIds(prev => prev.filter(loanId => loanId !== id))
    }

    return (
        <LoansContext value={{ loanIds, isLoaned, getBlockReason, borrow, giveBack }}>
            {children}
        </LoansContext>
    )
}

export default LoansProvider

export function useLoans() {
    const context = use(LoansContext)
    if (!context) {
        throw new Error("useLoans deve essere usato da un componente dentro <LoansProvider />")
    }
    return context
}
