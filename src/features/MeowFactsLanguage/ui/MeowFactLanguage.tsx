import { AppSelect } from '@/shared/ui/Select/AppSelect.tsx'
import { useMeow } from '@/app/providers/MeowContext'
import {
    MeowFactLanguages,
    type TypeMeowFactLanguage,
} from '@/shared/config/languages'

export const MeowFactLanguage = () => {
    const { language, setLanguage } = useMeow()

    return (
        <AppSelect<TypeMeowFactLanguage>
            value={language}
            onChange={setLanguage}
            options={Object.values(MeowFactLanguages)}
            defaultValue={MeowFactLanguages[0]}
        />
    )
}
