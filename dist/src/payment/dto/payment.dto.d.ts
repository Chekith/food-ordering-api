export declare class CreatePaymentMethodInput {
    type: string;
    provider: string;
    lastFour?: string;
    expiryDate?: string;
    isDefault?: boolean;
}
export declare class UpdatePaymentMethodInput {
    type?: string;
    provider?: string;
    lastFour?: string;
    expiryDate?: string;
    isDefault?: boolean;
}
export declare class ProcessPaymentInput {
    orderId: string;
    paymentMethodId: string;
}
export declare class PaymentMethodResponse {
    id: string;
    type: string;
    provider: string;
    lastFour?: string;
    expiryDate?: string;
    isDefault: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare class PaymentResponse {
    id: string;
    amount: number;
    status: string;
    transactionId?: string;
    createdAt: Date;
    updatedAt: Date;
    paymentMethod: {
        id: string;
        type: string;
        provider: string;
        lastFour?: string;
        isDefault: boolean;
    };
    order: {
        id: string;
        orderNumber: string;
        status: string;
        totalAmount: number;
    };
}
