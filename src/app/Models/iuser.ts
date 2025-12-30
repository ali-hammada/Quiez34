export interface IUser {
    id: number;
    name: string;
    email: string;
    password: string;
    role?: string; // Optional role for future use
}
