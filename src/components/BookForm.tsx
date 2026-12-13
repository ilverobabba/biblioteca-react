import { useState } from "react";
import { Loader2, Save } from "lucide-react";
import Button from "./Button";
import type { BookFormValues } from "../types/book";

type BookFormProps = {
    // se c'è, il form modifica questo libro; se manca, il form aggiunge un libro nuovo
    book?: BookFormValues;
    onSubmit: (values: BookFormValues) => Promise<void>;
}

// Nel form tengo i valori come STRINGHE (è quello che dà <input>),
// così posso capire se chi scrive ha lasciato vuoto o ha messo qualcosa che non è un numero.
type FormFields = {
    title: string;
    author: string;
    year: string;
    pages: string;
}

// per ogni campo, un eventuale messaggio di errore
type FormErrors = Partial<Record<keyof FormFields, string>>

// trasforma il testo in numero; se è vuoto o non è un numero torna null
function toNumber(text: string): number | null {
    if (text.trim() === '') {
        return null
    }
    const n = Number(text)
    return Number.isFinite(n) ? n : null
}

// controlla i campi e torna gli errori trovati (oggetto vuoto = tutto ok)
function validate(fields: FormFields): FormErrors {
    const errors: FormErrors = {}

    if (fields.title.trim() === '') {
        errors.title = 'Il titolo è obbligatorio'
    }
    if (fields.author.trim() === '') {
        errors.author = "L'autore è obbligatorio"
    }

    const year = toNumber(fields.year)
    if (year === null || !Number.isInteger(year)) {
        errors.year = "Inserisci un anno valido (un numero intero)"
    } else if (year > new Date().getFullYear()) {
        errors.year = "L'anno non può essere nel futuro"
    }

    const pages = toNumber(fields.pages)
    if (pages === null || !Number.isInteger(pages) || pages <= 0) {
        errors.pages = 'Le pagine devono essere un numero maggiore di zero'
    }

    return errors
}

const inputClass = "bg-gray-200 rounded-full w-full py-2 px-4"

const BookForm = ({ book, onSubmit }: BookFormProps) => {
    // i valori iniziali: quelli del libro (modifica) oppure vuoti (aggiunta)
    const [fields, setFields] = useState<FormFields>({
        title: book?.title ?? '',
        author: book?.author ?? '',
        year: book ? String(book.year) : '',
        pages: book ? String(book.pages) : '',
    })
    const [errors, setErrors] = useState<FormErrors>({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState('')

    // un'unica funzione per aggiornare un campo qualsiasi
    function setField(name: keyof FormFields, value: string) {
        setFields(prev => ({ ...prev, [name]: value }))
    }

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        setSubmitError('')

        const foundErrors = validate(fields)
        setErrors(foundErrors)
        if (Object.keys(foundErrors).length > 0) {
            return // ci sono errori: non invio niente
        }

        setIsSubmitting(true)
        try {
            await onSubmit({
                title: fields.title.trim(),
                author: fields.author.trim(),
                year: Number(fields.year),
                pages: Number(fields.pages),
            })
        } catch {
            setSubmitError('Salvataggio non riuscito: controlla che json-server sia acceso e riprova')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div>
                <label htmlFor="title" className="block mb-1 font-medium">Titolo</label>
                <input
                    id="title"
                    className={inputClass}
                    value={fields.title}
                    onChange={e => setField('title', e.target.value)}
                />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>

            <div>
                <label htmlFor="author" className="block mb-1 font-medium">Autore</label>
                <input
                    id="author"
                    className={inputClass}
                    value={fields.author}
                    onChange={e => setField('author', e.target.value)}
                />
                {errors.author && <p className="text-red-500 text-sm mt-1">{errors.author}</p>}
            </div>

            <div>
                <label htmlFor="year" className="block mb-1 font-medium">Anno di uscita</label>
                <input
                    id="year"
                    type="number"
                    className={inputClass}
                    value={fields.year}
                    onChange={e => setField('year', e.target.value)}
                />
                {errors.year && <p className="text-red-500 text-sm mt-1">{errors.year}</p>}
            </div>

            <div>
                <label htmlFor="pages" className="block mb-1 font-medium">Pagine</label>
                <input
                    id="pages"
                    type="number"
                    className={inputClass}
                    value={fields.pages}
                    onChange={e => setField('pages', e.target.value)}
                />
                {errors.pages && <p className="text-red-500 text-sm mt-1">{errors.pages}</p>}
            </div>

            {submitError && <p className="text-red-500">{submitError}</p>}

            {/* disabilitato mentre il salvataggio è in corso: non si può premere due volte */}
            <Button type="submit" disabled={isSubmitting} className="w-fit">
                {isSubmitting ? <Loader2 className="animate-spin" /> : <Save />}
                {isSubmitting ? 'Salvataggio...' : book ? 'Salva modifiche' : 'Aggiungi libro'}
            </Button>
        </form>
    )
}

export default BookForm
