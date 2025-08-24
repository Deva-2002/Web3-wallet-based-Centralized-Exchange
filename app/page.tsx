"use client";
import Image from "next/image";
import { PrimaryButton } from "./Components/Button";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Dashboard from "./dashboard/page";

export default function Home() {
  const session=useSession();
  const router=useRouter();
  return (
    <div>
      {!session.data?.user?
      <div className="h-screen w-full flex flex-col justify-center items-center bg-gradient-to-br from-[#0f2027] via-[#2c5364] to-[#232526] overflow-y-hidden">
      <div className="backdrop-blur-md bg-white/10 rounded-2xl shadow-2xl px-10 py-12 flex flex-col items-center gap-8 max-w-xl">
        <h1 className="text-white font-extrabold text-4xl md:text-5xl text-center drop-shadow-lg tracking-tight">
          India’s only <span className="text-blue-400">wallet-based</span> <br /> centralized exchange
        </h1>
        <PrimaryButton onClick={()=>{
          signIn("google")
        }}>
          Login
        </PrimaryButton>
      </div>
    </div>:<Dashboard/>}
    </div>
  );
}
