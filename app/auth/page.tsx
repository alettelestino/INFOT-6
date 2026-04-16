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
    return
  }

  console.log("SIGNUP DATA:", data)

  // ❗ Check if user exists
  if (data.user) {
    const { error: insertError } = await supabase
      .from('profiles')
      .insert([
        {
          id: data.user.id,
          email: email,
        },
      ])

    if (insertError) {
      console.log("INSERT ERROR:", insertError)
    }
  } else {
    console.log("User is null — waiting for email confirmation")
  }

  setMessage('Sign-up successful! Check your email.')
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
  <div style={{
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#e5e7eb'
  }}>
    <div style={{
      width: '350px',
      padding: '40px 30px',
      borderRadius: '20px',
      background: 'linear-gradient(135deg, #5851db, #833ab4, #c13584, #e1306c, #fd1d1d, #f56040, #f77737)',
      color: 'white',
      boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
    }}>

      <h1 style={{
        textAlign: 'center',
        fontFamily: 'cursive',
        marginBottom: '25px'
      }}>
        Log-in/Sign-up
      </h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '10px',
          borderRadius: '6px',
          border: 'none'
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '10px',
          borderRadius: '6px',
          border: 'none'
        }}
      />

      <div style={{ textAlign: 'right', fontSize: '12px', marginBottom: '15px' }}>
        Forgotten password?
      </div>

      <button
        onClick={handleLogin}
        style={{
          width: '100%',
          padding: '10px',
          background: '#0ea5e9',
          border: 'none',
          borderRadius: '6px',
          color: 'white',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        Log In
      </button>

      <div style={{
        textAlign: 'center',
        margin: '15px 0',
        fontSize: '12px'
      }}>
        OR
      </div>

      <button
        onClick={handleSignUp}
        style={{
          width: '100%',
          padding: '10px',
          background: 'transparent',
          border: '1px solid white',
          borderRadius: '6px',
          color: 'white',
          cursor: 'pointer'
        }}
      >
        Sign Up
      </button>

      {message && (
        <p style={{
          marginTop: '15px',
          textAlign: 'center',
          fontSize: '13px',
          color: '#ffe4e6'
        }}>
          {message}
        </p>
      )}
    </div>
  </div>
)
}