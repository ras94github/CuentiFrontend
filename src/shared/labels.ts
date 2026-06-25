import type { GroupMode, SplitRule, GroupRole } from './types/group'
import type { MovementType } from './types/movement'

export const MODE_LABELS: Record<GroupMode, string> = {
  Reparto: 'Reparto',
  Hogar: 'Hogar',
}

export const SPLIT_RULE_LABELS: Record<SplitRule, string> = {
  Equal: 'A partes iguales',
  Percentage: 'Por porcentaje',
  Fixed: 'Partes fijas',
  Variable: 'Variable',
}

export const ROLE_LABELS: Record<GroupRole, string> = {
  Admin: 'Administrador',
  Editor: 'Editor',
  Reader: 'Lector',
}

export const MOVEMENT_TYPE_LABELS: Record<MovementType, string> = {
  Expense: 'Gasto',
  Income: 'Ingreso',
  Savings: 'Ahorro',
  Settlement: 'Liquidación',
}

export const MOVEMENT_TYPE_COLORS: Record<MovementType, string> = {
  Expense: 'var(--danger)',
  Income: 'var(--accent)',
  Savings: '#6b5a9a',
  Settlement: 'var(--muted)',
}

export const ALERT_TYPE_LABELS: Record<string, string> = {
  EarlyWarning: 'alerta temprana',
  LimitExceeded: 'límite superado',
  ForecastExceeded: 'previsión superada',
}
