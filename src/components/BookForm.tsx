import { useState } from "react";
import { Loader2, Save } from "lucide-react";
import Button from "./Button";
import type { BookFormValues } from "../types/book";

type BookFormProps = {
    book?: BookFormValues;
    onSubmit: (values: BookFormValues) => Promise<void>;
}

type FormFields = {
    title: string;
    author: string;
    year: string;
    pages: string;
}


type FormErrors = Partial<Record<keyof FormFields, string>>


function toNumber(text: string): number | null {
    if (text.trim() === '') {
        return null
    }
    const n = Number(text)
    return Number.isFinite(n) ? n : null
}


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
    
    const [fields, setFields] = useState<FormFields>({
        title: book?.title ?? '',
        author: book?.author ?? '',
        year: book ? String(book.year) : '',
        pages: book ? String(book.pages) : '',
    })
    const [errors, setErrors] = useState<FormErrors>({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState('')

    
    function setField(name: keyof FormFields, value: string) {
        setFields(prev => ({ ...prev, [name]: value }))
    }

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        setSubmitError('')

        const foundErrors = validate(fields)
        setErrors(foundErrors)
        if (Object.keys(foundErrors).length > 0) {
            return 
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
