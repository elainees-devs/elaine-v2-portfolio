export interface ErrorOuput{
success: string;
message: string;
errors?:Record<string, string[]>;
}
