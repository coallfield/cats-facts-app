import { AxiosError } from 'axios'

import { instance } from '@/shared/config/axiosInstance.ts'
import type { TypeMeowFact, MeowFactResponseType } from '../model/type.ts'
import type { TypeMeowFactLanguage } from '@/shared/config/languages.ts'
import { ApiError, UnexpectedError } from '@/shared/lib/errors.ts'

class MeowFactApi {
    async getMeowFacts(
        count: number = 5,
        lang: TypeMeowFactLanguage = 'rus',
    ): Promise<TypeMeowFact[]> {
        try {
            const response = await instance<MeowFactResponseType>({
                method: 'GET',
                params: {
                    count,
                    lang,
                },
            })
            return response.data.data
        } catch (e) {
            if (e instanceof AxiosError) {
                throw new ApiError(
                    e.message,
                    e.response?.status,
                    e.response?.data,
                )
            }
            throw new UnexpectedError(e)
        }
    }
}

export const meowFactAPI = new MeowFactApi()
