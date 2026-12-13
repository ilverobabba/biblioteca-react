import { Link } from "react-router";
import Button from "./Button";

type NotFoundProps = {
    message: string;
}

// usato sia per gli indirizzi che non esistono sia per i libri che non esistono
const NotFound = ({ message }: NotFoundProps) => {
    return (
        <div className="text-center py-12">
            <h1 className="font-bold text-4xl mb-4">404</h1>
            <p className="mb-6">{message}</p>
            <Link to="/">
                <Button>Torna alla lista</Button>
            </Link>
        </div>
    )
}

export default NotFound
