import { createContext, type ReactNode, useContext, useState } from 'react'
import type { TypeMeowFactLanguage } from '@/shared/config/languages'

interface MeowContext {
    count: number
    setCount: (count: number) => void
    language: TypeMeowFactLanguage
    setLanguage: (language: TypeMeowFactLanguage) => void
}

const MeowContext = createContext<MeowContext | null>(null)

interface Props {
    children: ReactNode
}

export const MeowProvider = ({ children }: Props) => {
    const [count, setCount] = useState(1)
    const [language, setLanguage] = useState<TypeMeowFactLanguage>('rus')

    return (
        <MeowContext.Provider
            value={{ count, setCount, language, setLanguage }}
        >
            {children}
        </MeowContext.Provider>
    )
}

export const useMeowContext = () => {
    const context = useContext(MeowContext)
    if (!context) throw new Error('useMeow must be used within a MeowProvider')
    return context
}
