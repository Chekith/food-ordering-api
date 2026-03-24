import { UserService } from './user.service';
import { UpdateUserInput } from './dto/user.dto';
export declare class UserController {
    private userService;
    constructor(userService: UserService);
    findAll(): Promise<{
        id: string;
        email: string;
        name: string;
        role: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string, req: any): Promise<{
        id: string;
        email: string;
        name: string;
        role: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, updateUserDto: UpdateUserInput, req: any): Promise<{
        id: string;
        email: string;
        name: string;
        role: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        email: string;
        name: string;
        role: string;
        country: string;
    }>;
}
