import { MeowFactCard, useMeowFacts } from '@/entities/MeowFactCard'
import cls from './MeowFactList.module.css'

export const MeowFactList = () => {
    const { meowFacts } = useMeowFacts()
    return (
        <div className={cls.meowFactList}>
            {meowFacts.map((meowFact) => {
                return <MeowFactCard key={meowFact} meowFact={meowFact} />
            })}
        </div>
    )
}
