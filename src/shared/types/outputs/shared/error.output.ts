export interface IErrorOuput{
success: boolean;
message: string;
errors?:Record<string, string[]>;
}
