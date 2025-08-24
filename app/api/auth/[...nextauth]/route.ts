import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google";
import db from "@/app/db/index";
import { Keypair } from "@solana/web3.js";

import { console } from "inspector";

const handler = NextAuth({
  providers: [
  GoogleProvider({
    clientId: process.env.GOOGLE_CLIENT_ID??"",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET??""
  }),],
  callbacks:{
    async signIn({ user, account, profile, email, credentials }) {
        if(account?.provider!=="google"){
            console.log("invalid provide");
            return false;
        }
        const email_user=user.email;
        if(email_user!=email){
            console.log("invalid email")
            return false;
        }
        console.log({user, account, profile, email, credentials });
        const extUser=await db.user.findFirst({where:{username:user.email??""}})
        if(extUser){
            console.log("user already exist");
            return true;
        }

        const key_pair=Keypair.generate();
        const pub_key=key_pair.publicKey.toBase58();
        const pvt_key=key_pair.secretKey;

        await db.user.create({
            data:{
                username:user.email??"",
                image:profile?.image??"",
                password:"",
                name:profile?.name??"",
                solWallet:{
                    create:{
                        publickey:pub_key,
                        privatekey:pvt_key.toString()
                    }
                },
                inrWallet:{
                    create:{
                        balances:0
                    }
                }
            }
        })
      return true;
    },
  }
})

export { handler as GET, handler as POST }