export interface APIResponseOutput<T>{
success: string;
message: string;
data?:T;
}