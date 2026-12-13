import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import NewBookPage from './pages/NewBookPage'
import BookPage from './pages/BookPage'
import NotFoundPage from './pages/NotFoundPage'
import LoansProvider from './context/LoansContext'

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/books/new', element: <NewBookPage /> },
      { path: '/books/:id', element: <BookPage /> },
      // "*" prende tutti gli indirizzi che non corrispondono a nessuna delle altre route
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

// il Provider sta FUORI dal router: i prestiti vivono sopra tutte le pagine,
// quindi non si perdono quando si cambia pagina
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LoansProvider>
      <RouterProvider router={router} />
    </LoansProvider>
  </StrictMode>,
)
