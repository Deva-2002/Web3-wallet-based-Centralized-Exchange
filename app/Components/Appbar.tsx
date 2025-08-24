"use client"
import { signIn, signOut, useSession } from "next-auth/react";
import React from "react";
import { PrimaryButton } from "./Button";

const Appbar = () => {
    const session=useSession();
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-gray-900 text-white shadow-md">
      {/* Logo */}
      <div className="text-2xl font-bold cursor-pointer">
        DCEX
      </div>

     {session.data?.user?
     <PrimaryButton onClick={()=>{
        signOut()
     }}>SIgn Out</PrimaryButton>:
     <PrimaryButton onClick={()=>{
        signIn("google")
     }}>Sign In</PrimaryButton>}
    </header>

  );
};

export default Appbar;
