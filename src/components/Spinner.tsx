import { Loader2 } from "lucide-react";

type SpinnerProps = {
    text?: string;
}


const Spinner = ({ text = 'Caricamento...' }: SpinnerProps) => {
    return (
        <p className="flex items-center justify-center gap-2 py-8 opacity-70">
            <Loader2 className="animate-spin" /> {text}
        </p>
    )
}

export default Spinner
