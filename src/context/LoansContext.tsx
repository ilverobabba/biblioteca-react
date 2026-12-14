import { createContext, use, useState, type ReactNode } from "react";
import type { Book } from "../types/book";

export const MAX_LOANS = 3

type LoansContextType = {
    loanIds: string[];
    isLoaned: (id: string) => boolean;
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
