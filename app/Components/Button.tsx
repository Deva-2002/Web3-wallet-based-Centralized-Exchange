"use client";
import { ReactNode } from "react";

interface PrimaryButtonProps {
  children: ReactNode;
  onClick: () => void;
}

export const PrimaryButton = ({ children, onClick }: PrimaryButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="mt-4 px-8 py-3 text-lg font-semibold rounded-full shadow-lg 
                 bg-gradient-to-r from-blue-500 to-purple-500 
                 hover:from-blue-600 hover:to-purple-600 
                 transition-all duration-200"
    >
      {children}
    </button>
  );
};
