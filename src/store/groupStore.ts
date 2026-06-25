import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Group } from '../shared/types/group'

interface GroupState {
  activeGroup: Group | null
  setActiveGroup: (group: Group) => void
  clearActiveGroup: () => void
}

export const useGroupStore = create<GroupState>()(
  persist(
    (set) => ({
      activeGroup: null,
      setActiveGroup: (group) => set({ activeGroup: group }),
      clearActiveGroup: () => set({ activeGroup: null }),
    }),
    { name: 'cuenti-group' }
  )
)
