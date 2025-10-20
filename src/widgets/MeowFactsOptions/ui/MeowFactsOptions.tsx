import { MeowFactsCountInput } from '@/features/MeowFactsCount'
import { MeowFactLanguage } from '@/features/MeowFactsLanguage'
import cls from './MeowFactsOptions.module.css'

export const MeowFactsOptions = () => {
    return (
        <div className={cls.meowFactOptions}>
            <MeowFactsCountInput />
            <MeowFactLanguage />
        </div>
    )
}
