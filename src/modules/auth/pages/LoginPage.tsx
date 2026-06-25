import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { authApi } from '../../../api/auth'
import { useAuthStore } from '../../../store/authStore'

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 9,
  border: '1px solid var(--border)',
  background: 'var(--field)',
  font: "400 13.5px 'Hanken Grotesk'",
  color: 'var(--ink)',
  outline: 'none',
  transition: 'border-color 0.12s',
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  font: "500 12.5px 'Hanken Grotesk'",
  color: 'var(--muted)',
  marginBottom: 6,
}

export default function LoginPage() {
  const navigate = useNavigate()
  const { setTokens, setUser } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const { mutate, isPending, error } = useMutation({
    mutationFn: async () => {
      const auth = await authApi.login({ email, password })
      setTokens(auth.accessToken, auth.refreshToken)
      const profile = await authApi.me()
      return profile
    },
    onSuccess: (profile) => {
      setUser(profile)
      navigate('/')
    },
  })

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--hero)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
      }}
    >
      <div style={{ width: '100%', maxWidth: 380 }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 11, marginBottom: 32 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: '50%', border: '2.5px solid #fff' }} />
          </div>
          <span style={{ font: "700 22px 'Hanken Grotesk'", letterSpacing: '-0.02em', color: '#fff' }}>
            Cuenti
          </span>
        </div>

        {/* Card */}
        <div
          style={{
            background: 'var(--surface)',
            borderRadius: 16,
            padding: '28px 26px',
            boxShadow: '0 8px 40px rgba(0,0,0,0.3)',
          }}
        >
          <div style={{ font: "700 17px 'Hanken Grotesk'", color: 'var(--ink)', marginBottom: 20 }}>
            Iniciar sesión
          </div>

          {error && (
            <div
              style={{
                marginBottom: 16,
                padding: '10px 13px',
                background: 'var(--danger-soft)',
                border: '1px solid #e8c9c1',
                borderRadius: 8,
                font: "400 12.5px 'Hanken Grotesk'",
                color: 'var(--danger)',
              }}
            >
              Email o contraseña incorrectos.
            </div>
          )}

          <form
            onSubmit={(e) => { e.preventDefault(); mutate() }}
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            <div>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Contraseña</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={inputStyle}
              />
            </div>
            <button
              type="submit"
              disabled={isPending}
              style={{
                marginTop: 4,
                padding: '11px 0',
                background: isPending ? 'var(--accent-soft)' : 'var(--accent)',
                color: isPending ? 'var(--accent-ink)' : '#fff',
                border: 'none',
                borderRadius: 9,
                font: "600 14px 'Hanken Grotesk'",
                cursor: isPending ? 'not-allowed' : 'pointer',
                transition: 'background 0.12s',
              }}
            >
              {isPending ? 'Entrando…' : 'Entrar'}
            </button>
          </form>

          <div
            style={{
              marginTop: 18,
              textAlign: 'center',
              font: "400 12.5px 'Hanken Grotesk'",
              color: 'var(--muted)',
            }}
          >
            ¿No tienes cuenta?{' '}
            <Link to="/register" style={{ color: 'var(--accent-ink)', textDecoration: 'none', fontWeight: 600 }}>
              Regístrate
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
