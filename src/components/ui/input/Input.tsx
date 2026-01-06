import React from "react";
import { cn } from "../../../utils/cn";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  helperText?: string;
}

export const Input = ({
  className,
  error = false,
  helperText,
  ...props
}: InputProps) => {
  return (
    <div className="w-full">
      <input
        className={cn(
          "w-full px-4 py-2 border rounded-md font-medium transition focus:outline-none focus:ring-2",
          {
            "border-gray-300 focus:ring-blue-500 focus:border-transparent":
              !error,
            "border-red-500 focus:ring-red-500 focus:border-transparent":
              error,
          },
          className
        )}
        {...props}
      />
      {helperText && (
        <p
          className={cn("mt-1 text-sm", {
            "text-red-600": error,
            "text-gray-600": !error,
          })}
        >
          {helperText}
        </p>
      )}
    </div>
  );
};
