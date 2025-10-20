import cls from './MeowFactCard.module.css'
import type { TypeMeowFact } from '../model/type.ts'

interface Props {
    meowFact: TypeMeowFact
}

export const MeowFactCard = (props: Props) => {
    const { meowFact } = props

    return (
        <div className={cls.card}>
            <span className={cls.cardBody}>{meowFact}</span>
        </div>
    )
}
