"use client"
import SignInAndSingUpForm from "@/components/SignInAndSingUpForm"
import { Button } from "@/components/ui/button"
import { useAuthStores } from "@/stores/authStores"
import { useRouter } from "next/dist/client/components/navigation"
import { Bitcount_Single_Ink } from "next/font/google"
import { useEffect } from "react"

export default function Home() {
  const { token } = useAuthStores()
  const router = useRouter()

  useEffect(() => {
    if (token) {
      router.push("/dashboard")
    }
  }, [token, router])

  if (token) {
    return <div>Redirecting to dashboard...</div>
  }
  return (  
      <SignInAndSingUpForm />

  )
}
