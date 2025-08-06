export interface ApiResponse<T> {
    Succeeded: boolean;
    Message: string | null;
    Errors: string[] | null;
    Data: T;
    EstatusCode: number;
    response: string;
}