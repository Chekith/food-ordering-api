import { PaymentService } from './payment.service';
import { CreatePaymentMethodInput, UpdatePaymentMethodInput, ProcessPaymentInput } from './dto/payment.dto';
export declare class PaymentController {
    private paymentService;
    constructor(paymentService: PaymentService);
    findAll(req: any): Promise<{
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
    findOne(id: string, req: any): Promise<{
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
    create(createPaymentMethodDto: CreatePaymentMethodInput, req: any): Promise<{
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
    update(id: string, updatePaymentMethodDto: UpdatePaymentMethodInput, req: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: string;
        provider: string;
        lastFour: string;
        expiryDate: string;
        isDefault: boolean;
    }>;
    remove(id: string, req: any): Promise<{
        id: string;
        type: string;
        provider: string;
        lastFour: string;
        isDefault: boolean;
    }>;
}
export declare class PaymentProcessController {
    private paymentService;
    constructor(paymentService: PaymentService);
    processPayment(processPaymentDto: ProcessPaymentInput, req: any): Promise<{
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
    findByOrder(orderId: string, req: any): Promise<({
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
