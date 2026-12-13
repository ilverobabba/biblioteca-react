// Il tipo del libro, scritto leggendo i campi di db.json.
// ATTENZIONE: in db.json gli id sono stringhe ("1", "2"...), quindi id e genreId sono string.
export type Book = {
    id: string;
    title: string;
    author: string;
    year: number;
    pages: number;
    available: boolean;
    genreId: string;
}

// Un libro "senza id": è quello che mandiamo al server quando ne creiamo uno nuovo
// (l'id lo genera json-server)
export type BookInput = Omit<Book, 'id'>

// I 4 campi che si compilano nel form
export type BookFormValues = Pick<Book, 'title' | 'author' | 'year' | 'pages'>
