export declare class CreateOrderInput {
    restaurantId: string;
    deliveryAddress: string;
}
export declare class AddOrderItemInput {
    menuItemId: string;
    quantity: number;
}
export declare class OrderResponse {
    id: string;
    orderNumber: string;
    status: string;
    totalAmount: number;
    deliveryAddress: string;
    createdAt: Date;
    updatedAt: Date;
    restaurant: {
        id: string;
        name: string;
        description: string;
        address: string;
        country: string;
    };
    items: {
        id: string;
        quantity: number;
        price: number;
        menuItem: {
            id: string;
            name: string;
            description?: string;
            price: number;
            category: string;
        };
    }[];
}
export declare class OrderItemResponse {
    id: string;
    quantity: number;
    price: number;
    createdAt: Date;
    updatedAt: Date;
    order: {
        id: string;
        orderNumber: string;
        status: string;
    };
    menuItem: {
        id: string;
        name: string;
        description?: string;
        price: number;
        category: string;
    };
}
