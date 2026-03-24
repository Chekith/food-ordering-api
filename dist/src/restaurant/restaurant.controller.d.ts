import { RestaurantService } from './restaurant.service';
import { CreateRestaurantInput, UpdateRestaurantInput } from './dto/restaurant.dto';
export declare class RestaurantController {
    private restaurantService;
    constructor(restaurantService: RestaurantService);
    findAll(req: any): Promise<({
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
    findOne(id: string, req: any): Promise<{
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
    create(createRestaurantDto: CreateRestaurantInput, req: any): Promise<{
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
    update(id: string, updateRestaurantDto: UpdateRestaurantInput): Promise<{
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
}
