export interface APIResponseOutput<T>{
success: boolean;
message: string;
data?:T;
}