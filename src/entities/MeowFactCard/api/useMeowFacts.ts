import { useEffect, useState } from 'react'
import { meowFactAPI } from './moewFactApi.ts'
import type { TypeMeowFact } from '../model/type.ts'
import { useMeow } from '@/app/providers/MeowContext'
import { useDebounce } from '@/shared/lib/useDebounce'

export const useMeowFacts = () => {
    const [meowFacts, setMeowFacts] = useState<TypeMeowFact[]>([])
    const { count, language } = useMeow()
    const debouncedCount = useDebounce(count, 500)

    const fetchFacts = async () => {
        try {
            const data = await meowFactAPI.getMeowFacts(count, language)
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
