import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentMethodInput, UpdatePaymentMethodInput, ProcessPaymentInput } from './dto/payment.dto';
export declare class PaymentService {
    private prisma;
    constructor(prisma: PrismaService);
    createPaymentMethod(createPaymentMethodInput: CreatePaymentMethodInput, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        type: string;
        provider: string;
        lastFour: string | null;
        expiryDate: string | null;
        isDefault: boolean;
    }>;
    findAllPaymentMethods(userId: string, userRole?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        user: {
            id: string;
            email: string;
            password: string;
            name: string;
            role: string;
            country: string;
            createdAt: Date;
            updatedAt: Date;
        };
        type: string;
        provider: string;
        lastFour: string;
        expiryDate: string;
        isDefault: boolean;
    }[]>;
    findOnePaymentMethod(id: string, userId: string, userRole?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        user: {
            id: string;
            email: string;
            password: string;
            name: string;
            role: string;
            country: string;
            createdAt: Date;
            updatedAt: Date;
        };
        type: string;
        provider: string;
        lastFour: string;
        expiryDate: string;
        isDefault: boolean;
    }>;
    updatePaymentMethod(id: string, updatePaymentMethodInput: UpdatePaymentMethodInput, userId: string, userRole?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: string;
        provider: string;
        lastFour: string;
        expiryDate: string;
        isDefault: boolean;
    }>;
    removePaymentMethod(id: string, userId: string, userRole?: string): Promise<{
        id: string;
        type: string;
        provider: string;
        lastFour: string;
        isDefault: boolean;
    }>;
    processPayment(processPaymentInput: ProcessPaymentInput, userId: string, userRole?: string): Promise<{
        order: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            restaurantId: string;
            deliveryAddress: string;
            orderNumber: string;
            status: string;
            totalAmount: number;
            userId: string;
        };
        paymentMethod: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            type: string;
            provider: string;
            lastFour: string | null;
            expiryDate: string | null;
            isDefault: boolean;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        orderId: string;
        amount: number;
        transactionId: string | null;
        paymentMethodId: string;
    }>;
    findPaymentsByOrder(orderId: string, userId?: string, userRole?: string): Promise<({
        order: {
            id: string;
            orderNumber: string;
            status: string;
        };
        paymentMethod: {
            id: string;
            type: string;
            provider: string;
            lastFour: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        orderId: string;
        amount: number;
        transactionId: string | null;
        paymentMethodId: string;
    })[]>;
}
