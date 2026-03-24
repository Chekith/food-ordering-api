import { PrismaService } from '../prisma/prisma.service';
import { CreateRestaurantInput, UpdateRestaurantInput } from './dto/restaurant.dto';
export declare class RestaurantService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createRestaurantInput: CreateRestaurantInput): Promise<{
        menuItems: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            price: number;
            category: string;
            available: boolean;
            restaurantId: string;
        }[];
    } & {
        id: string;
        email: string | null;
        name: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        address: string;
        phone: string | null;
    }>;
    findAll(user?: any): Promise<({
        menuItems: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            price: number;
            category: string;
            available: boolean;
            restaurantId: string;
        }[];
    } & {
        id: string;
        email: string | null;
        name: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        address: string;
        phone: string | null;
    })[]>;
    findOne(id: string, user?: any): Promise<{
        menuItems: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            price: number;
            category: string;
            available: boolean;
            restaurantId: string;
        }[];
    } & {
        id: string;
        email: string | null;
        name: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        address: string;
        phone: string | null;
    }>;
    update(id: string, updateRestaurantInput: UpdateRestaurantInput): Promise<{
        menuItems: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            price: number;
            category: string;
            available: boolean;
            restaurantId: string;
        }[];
    } & {
        id: string;
        email: string | null;
        name: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        address: string;
        phone: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        email: string | null;
        name: string;
        country: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        address: string;
        phone: string | null;
    }>;
    createMenuItem(restaurantId: string, menuItemData: any): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        price: number;
        category: string;
        available: boolean;
        restaurantId: string;
    }>;
    updateMenuItem(id: string, menuItemData: any): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        price: number;
        category: string;
        available: boolean;
        restaurantId: string;
    }>;
    removeMenuItem(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        price: number;
        category: string;
        available: boolean;
        restaurantId: string;
    }>;
}
