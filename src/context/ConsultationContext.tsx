import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export interface ConsultationContext {
  mentorId?: string
  mentorName?: string
  source?: 'list_preview' | 'detail' | 'global'
}

interface ConsultationState {
  isOpen: boolean
  context: ConsultationContext
  openConsultation: (ctx?: ConsultationContext) => void
  closeConsultation: () => void
}

const ConsultationCtx = createContext<ConsultationState | null>(null)

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [context, setContext] = useState<ConsultationContext>({ source: 'global' })

  const openConsultation = useCallback((ctx?: ConsultationContext) => {
    setContext(ctx ?? { source: 'global' })
    setIsOpen(true)
  }, [])

  const closeConsultation = useCallback(() => setIsOpen(false), [])

  const value = useMemo(
    () => ({ isOpen, context, openConsultation, closeConsultation }),
    [isOpen, context, openConsultation, closeConsultation],
  )

  return <ConsultationCtx.Provider value={value}>{children}</ConsultationCtx.Provider>
}

export function useConsultation() {
  const ctx = useContext(ConsultationCtx)
  if (!ctx) throw new Error('useConsultation must be used within ConsultationProvider')
  return ctx
}
