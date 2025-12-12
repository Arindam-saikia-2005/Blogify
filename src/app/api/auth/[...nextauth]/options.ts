import { dbConnect } from "@/lib/dbConnect";
import { UserModel } from "@/model/user";
import { NextAuthOptions } from "next-auth";
import bcrypt from "bcrypt"
import CredentialsProvider from "next-auth/providers/credentials";



export const AuthOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials: any, req): Promise<any> {
        await dbConnect()

        try {
          const user = await UserModel.findOne({
            email: credentials.email
          })
          if (!user) {
            throw new Error("No User found with this email")
          }

          const isMatch = await bcrypt.compare(credentials.password, user.password)

          if (!isMatch) {
            throw new Error("Incorrect Username and password!")
          } else {
            return user
          }
        } catch (error: any) {
          throw new Error(error.message || "Authenication Error")
        }
      }
    })
  ],
  session: {
    strategy: "jwt"
  },
  jwt: {
    secret: process.env.NEXTAUTH_SECRET
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token._id = user._id?.toString();
        token.username = user.username
      }
      return token;
    },
    async session({ session, token }) {
      // if (token) {
      //     session.user._id = token._id;
      //     session.user.username = token.username;
      //     session.accessToken = token
      // }
      if (token) {
        session.user = {
          _id: token._id,
          email: token.email
        };
        session.accessToken = token
      }
      return session
    },
  },
  pages: {
    signIn: "/sign-in"
  },

}