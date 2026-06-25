import { cardStyle, primaryBtn } from '../../../shared/components/ui'
import { fmtAmount, currencySymbol } from '../../../shared/utils/format'
import type { Group } from '../../../shared/types/group'
import { useGroupMembers } from '../hooks/useGroups'
import { useSettlements, useCreateSettlement } from '../hooks/useSettlements'

export default function SettlementsSection({ group }: { group: Group }) {
  const { data: members } = useGroupMembers(group.id)
  const { data, isLoading } = useSettlements(group.id)
  const createSettlement = useCreateSettlement(group.id)
  const sym = currencySymbol(group.currency)

  const nameOf = (userId: string) =>
    members?.find((m) => m.userId === userId)?.name ?? userId.slice(0, 6)

  const settle = (fromUserId: string, toUserId: string, amount: number) => {
    createSettlement.mutate({
      fromUserId,
      toUserId,
      amount,
      date: new Date().toISOString().slice(0, 10),
    })
  }

  return (
    <div style={{ ...cardStyle, overflow: 'hidden' }}>
      <div
        style={{
          padding: '15px 16px',
          borderBottom: '1px solid var(--border)',
          font: "600 13.5px 'Hanken Grotesk'",
          color: 'var(--ink)',
        }}
      >
        Saldos y liquidaciones
      </div>

      {isLoading ? (
        <div style={{ padding: '24px 16px', font: "400 13px 'Hanken Grotesk'", color: 'var(--muted)', textAlign: 'center' }}>
          Calculando saldos…
        </div>
      ) : (
        <>
          {/* Saldos por usuario */}
          <ul style={{ listStyle: 'none', margin: 0, padding: '8px 0' }}>
            {(data?.balances ?? []).map((b) => {
              const positive = b.balance >= 0
              return (
                <li
                  key={b.userId}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px' }}
                >
                  <span style={{ font: "500 13px 'Hanken Grotesk'", color: 'var(--ink)' }}>
                    {nameOf(b.userId)}
                  </span>
                  <span
                    style={{
                      font: "600 13px 'JetBrains Mono'",
                      color: positive ? 'var(--accent-ink)' : 'var(--danger)',
                    }}
                  >
                    {positive ? '+' : '−'}
                    {fmtAmount(Math.abs(b.balance))} {sym}
                  </span>
                </li>
              )
            })}
          </ul>

          {/* Liquidaciones sugeridas */}
          {(data?.suggestions ?? []).length > 0 ? (
            <div style={{ borderTop: '1px solid var(--border)', padding: '12px 16px' }}>
              <div style={{ font: "500 11px 'Hanken Grotesk'", color: 'var(--muted)', marginBottom: 10, letterSpacing: '0.04em' }}>
                LIQUIDACIONES SUGERIDAS
              </div>
              {(data?.suggestions ?? []).map((s, i) => (
                <div
                  key={i}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0' }}
                >
                  <div style={{ flex: 1, font: "500 12.5px 'Hanken Grotesk'", color: 'var(--ink)' }}>
                    {nameOf(s.fromUserId)} <span style={{ color: 'var(--muted)' }}>→</span> {nameOf(s.toUserId)}
                  </div>
                  <span style={{ font: "600 12.5px 'JetBrains Mono'", color: 'var(--ink)' }}>
                    {fmtAmount(s.amount)} {sym}
                  </span>
                  <button
                    onClick={() => settle(s.fromUserId, s.toUserId, s.amount)}
                    disabled={createSettlement.isPending}
                    style={{ ...primaryBtn, padding: '6px 12px', font: "600 12px 'Hanken Grotesk'" }}
                  >
                    Liquidar
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                borderTop: '1px solid var(--border)',
                padding: '16px',
                textAlign: 'center',
                font: "400 12.5px 'Hanken Grotesk'",
                color: 'var(--muted)',
              }}
            >
              Todo saldado. No hay liquidaciones pendientes.
            </div>
          )}
        </>
      )}
    </div>
  )
}
