import { AuthService } from './auth.service';
import { LoginInput, RegisterInput } from './dto/auth.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterInput): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            name: any;
            role: any;
            country: any;
        };
    }>;
    login(req: any, loginDto: LoginInput): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            name: any;
            role: any;
            country: any;
        };
    }>;
    getProfile(req: any): any;
}
