export declare class CreateUserInput {
    email: string;
    password: string;
    name: string;
    role?: string;
    country?: string;
}
export declare class UpdateUserInput {
    name?: string;
    role?: string;
    country?: string;
}
export declare class UserResponse {
    id: string;
    email: string;
    name: string;
    role: string;
    country: string;
    createdAt: Date;
    updatedAt: Date;
}
