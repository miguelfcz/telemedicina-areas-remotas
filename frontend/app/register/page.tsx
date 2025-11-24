'use client'
import React, { useState } from 'react'
import { Oxygen } from 'next/font/google'
import './register.css'
import axios from 'axios'


const oxygen = Oxygen({
    subsets: ['latin'],
    weight: ['300', '400', '700']
})

export default function Home() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [role, setRole] = useState('PACIENTE')

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()

        try {
            await axios.post('/api/register', {
                nome,
                email,
                senha,
                role
            })
        } catch (error) {
            console.error('Erro ao registrar:', error)
        }
    }

    return (
        <fieldset className={oxygen.className}>
            <legend>Registro</legend>
            <form action="/api/register" method="post" onSubmit={handleSubmit}>
                <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} name="nome" placeholder="Nome" required /> <br />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} name="email" placeholder="Email" required /> <br />
                <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} name="senha" placeholder="Senha" required /> <br />
                <label>
                    <input type="radio" checked={role === 'PACIENTE'} onChange={() => setRole('PACIENTE')} name="role" value="PACIENTE" /> Sou Paciente
                </label>
                <br />
                <label>
                    <input type="radio" checked={role === 'PROFISSIONAL'} onChange={() => setRole('PROFISSIONAL')} name="role" value="PROFISSIONAL" /> Sou Profissional
                </label>
                <br />
                <br />
                <button type="submit">Registrar</button>
            </form>
        </fieldset>
    )
}