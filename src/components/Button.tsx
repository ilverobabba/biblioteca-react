import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

type ButtonProps = ComponentProps<'button'> & {
    variant?: 'primary' | 'danger' | 'secondary';
}

const Button = ({ variant = 'primary', className, ...props }: ButtonProps) => {
    return (
        <button
            {...props}
            className={cn(
                "h-10 px-5 rounded-full flex gap-2 items-center justify-center font-medium",
                "enabled:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
                {
                    "bg-blue-500 text-white": variant === 'primary',
                    "bg-red-500 text-white": variant === 'danger',
                    "bg-gray-200": variant === 'secondary',
                },
                className,
            )}
        />
    )
}

export default Button
