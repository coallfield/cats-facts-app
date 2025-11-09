export class ApiError extends Error {
    status?: number
    detail?: unknown

    constructor(message: string, status?: number, detail?: unknown) {
        super(message)
        this.status = status
        this.detail = detail
    }
}

export class UnexpectedError extends ApiError {
    constructor(e: unknown) {
        super('Unexpected error', undefined, String(e))
    }
}
