export type Book = {
    id: string;
    title: string;
    author: string;
    year: number;
    pages: number;
    available: boolean;
    genreId: string;
}


export type BookInput = Omit<Book, 'id'>


export type BookFormValues = Pick<Book, 'title' | 'author' | 'year' | 'pages'>
