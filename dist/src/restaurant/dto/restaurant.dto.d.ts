export declare class CreateRestaurantInput {
    name: string;
    description: string;
    address: string;
    country: string;
    phone?: string;
    email?: string;
}
export declare class UpdateRestaurantInput {
    name?: string;
    description?: string;
    address?: string;
    country?: string;
    phone?: string;
    email?: string;
}
export declare class CreateMenuItemInput {
    name: string;
    description?: string;
    price: number;
    category: string;
    available?: boolean;
}
export declare class UpdateMenuItemInput {
    name?: string;
    description?: string;
    price?: number;
    category?: string;
    available?: boolean;
}
export declare class RestaurantResponse {
    id: string;
    name: string;
    description: string;
    address: string;
    country: string;
    phone?: string;
    email?: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare class MenuItemResponse {
    id: string;
    name: string;
    description?: string;
    price: number;
    category: string;
    available: boolean;
    restaurantId: string;
    createdAt: Date;
    updatedAt: Date;
}
