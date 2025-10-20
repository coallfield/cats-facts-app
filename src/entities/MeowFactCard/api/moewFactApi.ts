import { instance } from '@/shared/config/axiosInstance.ts'
import type { TypeMeowFact, MeowFactResponseType } from '../model/type.ts'
import type { TypeMeowFactLanguage } from '@/shared/config/languages.ts'

class MeowFactApi {
    async getMeowFacts(
        count: number = 5,
        lang: TypeMeowFactLanguage = 'rus',
    ): Promise<TypeMeowFact[]> {
        const response = await instance<MeowFactResponseType>({
            method: 'GET',
            params: {
                count,
                lang,
            },
        })
        return response.data.data
    }
}

export const meowFactAPI = new MeowFactApi()
