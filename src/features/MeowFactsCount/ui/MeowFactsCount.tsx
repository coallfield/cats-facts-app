import { AppInput } from '@/shared/ui/Input/AppInput'
import { useMeow } from '@/app/providers/MeowContext'

export const MeowFactsCountInput = () => {
    const { count, setCount } = useMeow()

    return (
        <AppInput
            onChange={(value) => setCount(Number(value))}
            placeholder="Enter number"
            type="number"
            value={count}
        />
    )
}
