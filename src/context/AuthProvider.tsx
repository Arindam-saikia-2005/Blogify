'use client'

import { SessionProvider } from "next-auth/react"
import React from "react"

interface ChildrenType {
    children:React.ReactNode
}

export default function AuthProvider({children} : ChildrenType) {
    return (
       <SessionProvider>
       {children}
       </SessionProvider>
    )
}