"use client"
import { useAuthStores } from '@/stores/authStores'
import { useRouter } from 'next/dist/client/components/navigation'
import { useForm } from 'react-hook-form'
import React, { useState } from 'react'
import { LoginFormData, LoginSchema, RegisterFormInput, RegisterSchema } from '@/schemas/authSchemas'
import { RegisterFormData } from '@/types/authTypes'
import { zodResolver } from '@hookform/resolvers/zod'

type FormData = LoginFormData | RegisterFormInput

export default function SignInAndSingUpForm() {
    const [isLogin, setIsLogin] = useState(true)
    const { login, register: registerUser, isLoading, error, clearError } = useAuthStores();
    const router = useRouter()
    const form = useForm<FormData>({
        resolver: zodResolver(isLogin ? LoginSchema : RegisterSchema),
        defaultValues: {
            email: "",
            password: "",
            ...(isLogin ? {} : { name: "" }), // ajoute le champ name pour le formulaire d'inscription
        },
    })
    const handleSubmit = async (data: FormData) => {
        clearError()
        try {
            if (isLogin) {
                await login(data as LoginFormData)
            } else {
                await registerUser(data as RegisterFormInput)
            }
            router.push("/dashboard")
        } catch (error) {
            console.error("Error during authentication:", error)
        }
    }

    return (
        <div>
            <h2>{isLogin ? "Sign In" : "Sign Up"}</h2>
        </div>
    )
}
