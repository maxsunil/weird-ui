import React from "react";
import { cn } from "../../../utils/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "outline";
};

export const Button = ({
    className,
    variant = "primary",
    ...props
}: ButtonProps) => {
    return (
        <button
            className={cn(
                "px-4 py-2 rounded-md font-medium transition",
                {
                    "bg-black text-white hover:bg-gray-800": variant === "primary",
                    "bg-gray-200 text-black": variant === "secondary",
                    "border border-gray-300": variant === "outline",
                },
                className
            )}
            {...props}
        />
    );
};
