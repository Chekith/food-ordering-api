import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderInput, AddOrderItemInput } from './dto/order.dto';
export declare class OrderService {
    private prisma;
    constructor(prisma: PrismaService);
    createOrder(createOrderInput: CreateOrderInput, userId: string): Promise<{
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
    findAll(userId?: string, userRole?: string): Promise<({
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
    findOne(id: string, userId?: string, userRole?: string): Promise<{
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
    updateOrderStatus(id: string, status: string, userId?: string, userRole?: string): Promise<{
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
    addOrderItem(orderId: string, addOrderItemInput: AddOrderItemInput, userId?: string, userRole?: string): Promise<{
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
    removeOrderItem(orderId: string, orderItemId: string, userId?: string, userRole?: string): Promise<{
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
    private updateOrderTotal;
    cancelOrder(id: string, userId?: string, userRole?: string): Promise<{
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
}
