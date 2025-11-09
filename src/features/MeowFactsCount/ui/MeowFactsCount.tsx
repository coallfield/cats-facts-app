import { AppInput } from '@/shared/ui/Input/AppInput'
import { useMeowContext } from '@/app/providers/MeowContext'

export const MeowFactsCountInput = () => {
    const { count, setCount } = useMeowContext()

    return (
        <AppInput
            onChange={(value) => setCount(Number(value))}
            placeholder="Enter number"
            type="number"
            value={count}
        />
    )
}
