import { AppSelect } from '@/shared/ui/Select/AppSelect.tsx'
import { useMeowContext } from '@/app/providers/MeowContext'
import {
    MeowFactLanguages,
    type TypeMeowFactLanguage,
} from '@/shared/config/languages'

export const MeowFactLanguage = () => {
    const { language, setLanguage } = useMeowContext()

    return (
        <AppSelect<TypeMeowFactLanguage>
            value={language}
            onChange={setLanguage}
            options={Object.values(MeowFactLanguages)}
            defaultValue={MeowFactLanguages[0]}
        />
    )
}
