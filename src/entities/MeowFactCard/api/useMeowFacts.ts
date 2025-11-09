import { useEffect, useState } from 'react'
import { meowFactAPI } from './moewFactApi.ts'
import type { TypeMeowFact } from '../model/type.ts'
import { useMeowContext } from '@/app/providers/MeowContext'
import { useDebounce } from '@/shared/lib/hooks/useDebounce.ts'

export const useMeowFacts = () => {
    const [meowFacts, setMeowFacts] = useState<TypeMeowFact[]>([])
    const { count, language } = useMeowContext()
    const debouncedCount = useDebounce(count, 500)
    const { getMeowFacts } = meowFactAPI

    const fetchFacts = async () => {
        try {
            const data = await getMeowFacts(count, language)
            setMeowFacts(data)
        } catch (e) {
            console.error(e)
        }
    }

    useEffect(() => {
        fetchFacts()
    }, [debouncedCount, language])

    return {
        meowFacts,
    }
}
