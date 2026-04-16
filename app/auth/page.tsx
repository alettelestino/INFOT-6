'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabaseClient'

export default function AuthPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const router = useRouter()

const handleSignUp = async () => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    setMessage(error.message)
  } else {
    console.log("SIGNUP SUCCESS:", data)
    setMessage("Signup successful! Now login.")
  }
}

const handleLogin = async () => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    setMessage(error.message)
  } else {
    console.log("LOGIN SUCCESS:", data)
    router.push('/dashboard')
  }
}

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h2>Login / Sign Up</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleSignUp}>Sign Up</button>
      <button onClick={handleLogin}>Login</button>

      <p>{message}</p>
    </div>
  )
}