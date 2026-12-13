import type { Book, BookInput } from "../types/book";
import { env } from "../utils/env";

const url = `${env.backendUrl}/books`

// fetch NON va in errore quando il server risponde 404 o 500: va in errore solo se il server è spento.
// Questa funzione fa fallire anche le risposte "cattive", così basta un solo try/catch nei componenti.
function check(res: Response) {
    if (!res.ok) {
        throw new Error(`Errore dal server: ${res.status}`)
    }
    return res
}

const jsonHeaders = { 'Content-Type': 'application/json' }

export async function getBooks(): Promise<Book[]> {
    const res = check(await fetch(url))
    return res.json()
}

// se il libro non esiste json-server risponde 404 e torniamo undefined
// (così la pagina può mostrare "libro non trovato")
export async function getBook(id: string): Promise<Book | undefined> {
    const res = await fetch(`${url}/${id}`)
    if (res.status === 404) {
        return undefined
    }
    return check(res).json()
}

export async function createBook(data: BookInput): Promise<Book> {
    const res = check(await fetch(url, {
        method: 'POST',
        headers: jsonHeaders,
        body: JSON.stringify(data),
    }))
    return res.json()
}

export async function updateBook(book: Book): Promise<Book> {
    const res = check(await fetch(`${url}/${book.id}`, {
        method: 'PUT',
        headers: jsonHeaders,
        body: JSON.stringify(book),
    }))
    return res.json()
}

export async function deleteBook(id: string): Promise<void> {
    check(await fetch(`${url}/${id}`, { method: 'DELETE' }))
}
