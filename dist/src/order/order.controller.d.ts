import { OrderService } from './order.service';
import { CreateOrderInput, AddOrderItemInput } from './dto/order.dto';
export declare class OrderController {
    private orderService;
    constructor(orderService: OrderService);
    findAll(req: any): Promise<({
        user: {
            id: string;
            email: string;
            name: string;
        };
        restaurant: {
            id: string;
            email: string | null;
            name: string;
            country: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            address: string;
            phone: string | null;
        };
        items: ({
            menuItem: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
                price: number;
                category: string;
                available: boolean;
                restaurantId: string;
            };
        } & {
            id: string;
            price: number;
            menuItemId: string;
            quantity: number;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
        deliveryAddress: string;
        orderNumber: string;
        status: string;
        totalAmount: number;
        userId: string;
    })[]>;
    findOne(id: string, req: any): Promise<{
        payments: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            orderId: string;
            amount: number;
            transactionId: string | null;
            paymentMethodId: string;
        }[];
        user: {
            id: string;
            email: string;
            name: string;
        };
        restaurant: {
            id: string;
            email: string | null;
            name: string;
            country: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            address: string;
            phone: string | null;
        };
        items: ({
            menuItem: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
                price: number;
                category: string;
                available: boolean;
                restaurantId: string;
            };
        } & {
            id: string;
            price: number;
            menuItemId: string;
            quantity: number;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
        deliveryAddress: string;
        orderNumber: string;
        status: string;
        totalAmount: number;
        userId: string;
    }>;
    create(createOrderDto: CreateOrderInput, req: any): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
        };
        restaurant: {
            id: string;
            email: string | null;
            name: string;
            country: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            address: string;
            phone: string | null;
        };
        items: {
            id: string;
            price: number;
            menuItemId: string;
            quantity: number;
            orderId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
        deliveryAddress: string;
        orderNumber: string;
        status: string;
        totalAmount: number;
        userId: string;
    }>;
    updateStatus(id: string, status: string, req: any): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
        };
        restaurant: {
            id: string;
            email: string | null;
            name: string;
            country: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            address: string;
            phone: string | null;
        };
        items: ({
            menuItem: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
                price: number;
                category: string;
                available: boolean;
                restaurantId: string;
            };
        } & {
            id: string;
            price: number;
            menuItemId: string;
            quantity: number;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
        deliveryAddress: string;
        orderNumber: string;
        status: string;
        totalAmount: number;
        userId: string;
    }>;
    cancel(id: string, req: any): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
        };
        restaurant: {
            id: string;
            email: string | null;
            name: string;
            country: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            address: string;
            phone: string | null;
        };
        items: ({
            menuItem: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
                price: number;
                category: string;
                available: boolean;
                restaurantId: string;
            };
        } & {
            id: string;
            price: number;
            menuItemId: string;
            quantity: number;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        restaurantId: string;
        deliveryAddress: string;
        orderNumber: string;
        status: string;
        totalAmount: number;
        userId: string;
    }>;
    addItem(orderId: string, addItemDto: AddOrderItemInput, req: any): Promise<{
        menuItem: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            price: number;
            category: string;
            available: boolean;
            restaurantId: string;
        };
    } & {
        id: string;
        price: number;
        menuItemId: string;
        quantity: number;
        orderId: string;
    }>;
}
