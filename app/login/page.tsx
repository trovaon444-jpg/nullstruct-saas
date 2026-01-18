'use client'

import { supabase } from '../lib/supabase'

export default function Login() {
    async function handleLogin(e: any) {
        e.preventDefault()

        const email = e.target.email.value
        const password = e.target.password.value

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        })

        if (error) alert(error.message)
        else window.location.href = '/dashboard'
    }

    return (
        <main style={{ padding: 40 }}>
            <h1>Login</h1>

            <form onSubmit={handleLogin}>
                <input name="email" placeholder="Email" />
                <br /><br />
                <input name="password" type="password" placeholder="Senha" />
                <br /><br />
                <button type="submit">Entrar</button>
            </form>
        </main>
    )
}
