export interface LoginInterface {
    user: string;
    password: string;
}

export interface LoginResponseInterface {
    token: string;
    user: string;
    rol: string;
    name: string;
    id: string;
    mustChangePassword: boolean,
    temporaryPassword: boolean
}