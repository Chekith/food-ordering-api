export declare class LoginInput {
    email: string;
    password: string;
}
export declare class RegisterInput {
    email: string;
    password: string;
    name: string;
    role?: string;
    country?: string;
}
export declare class UserResponse {
    id: string;
    email: string;
    name: string;
    role: string;
    country: string;
}
export declare class AuthResponse {
    access_token: string;
    user: UserResponse;
}
