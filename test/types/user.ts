export interface CreateUser {
    name: string;
    email: string;
    password: string;
    phone_number: string;
}
export interface LoginUser {
    email: string;
    password: string;
}