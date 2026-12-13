export const env = {
    // l'indirizzo di json-server, preso dal file .env (se manca uso quello di default)
    backendUrl: import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000',
}
