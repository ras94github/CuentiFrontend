import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { authApi } from '../../../api/auth'
import { useAuthStore } from '../../../store/authStore'
import { useGroupStore } from '../../../store/groupStore'
import { cardStyle, h1Style, inputStyle, labelStyle, primaryBtn } from '../../../shared/components/ui'
import CategoriesSection from '../../categories/components/CategoriesSection'

const CURRENCIES = ['EUR', 'USD', 'GBP']
const LANGUAGES = [
  { value: 'es-ES', label: 'Español' },
  { value: 'en-US', label: 'English' },
]

function ProfileCard() {
  const { user, setUser } = useAuthStore()
  const [name, setName] = useState(user?.name ?? '')
  const [currency, setCurrency] = useState(user?.currency ?? 'EUR')
  const [language, setLanguage] = useState(user?.language ?? 'es-ES')
  const [saved, setSaved] = useState(false)

  const save = useMutation({
    mutationFn: () => authApi.updateProfile({ name, currency, language }),
    onSuccess: (profile) => {
      setUser(profile)
      setSaved(true)
      setTimeout(() => setSaved(false), 1500)
    },
  })

  return (
    <div style={{ ...cardStyle, padding: '18px 18px' }}>
      <div style={{ font: "600 13.5px 'Hanken Grotesk'", color: 'var(--ink)', marginBottom: 14 }}>Perfil</div>
      <form
        onSubmit={(e) => { e.preventDefault(); save.mutate() }}
        style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
      >
        <div>
          <label style={labelStyle}>Nombre</label>
          <input value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Divisa</label>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} style={inputStyle}>
              {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Idioma</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} style={inputStyle}>
              {LANGUAGES.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'flex-end' }}>
          {saved && <span style={{ font: "500 12px 'Hanken Grotesk'", color: 'var(--accent-ink)' }}>Guardado ✓</span>}
          <button type="submit" disabled={save.isPending} style={primaryBtn}>
            {save.isPending ? 'Guardando…' : 'Guardar'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default function SettingsPage() {
  const { user } = useAuthStore()
  const { activeGroup } = useGroupStore()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={h1Style}>Ajustes</div>

      {user && <ProfileCard />}

      {activeGroup ? (
        <CategoriesSection group={activeGroup} />
      ) : (
        <div style={{ ...cardStyle, padding: '24px 18px', textAlign: 'center', font: "400 13px 'Hanken Grotesk'", color: 'var(--muted)' }}>
          Selecciona un grupo para gestionar sus categorías.
        </div>
      )}
    </div>
  )
}
