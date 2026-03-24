import { PrismaService } from '../prisma/prisma.service';
import { CreateUserInput } from './dto/user.dto';
export declare class UserService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createUserInput: CreateUserInput): Promise<{
        id: string;
        email: string;
        password: string;
        name: string;
        role: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(): Promise<{
        id: string;
        email: string;
        name: string;
        role: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        email: string;
        name: string;
        role: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findByEmail(email: string): Promise<{
        id: string;
        email: string;
        password: string;
        name: string;
        role: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, updateUserInput: Partial<CreateUserInput>): Promise<{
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
