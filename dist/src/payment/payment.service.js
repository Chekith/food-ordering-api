"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PaymentService = class PaymentService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createPaymentMethod(createPaymentMethodInput, userId) {
        const existingMethods = await this.prisma.paymentMethod.findMany({
            where: { userId },
        });
        const isDefault = existingMethods.length === 0 || createPaymentMethodInput.isDefault;
        if (isDefault) {
            await this.prisma.paymentMethod.updateMany({
                where: { userId },
                data: { isDefault: false },
            });
        }
        return this.prisma.paymentMethod.create({
            data: {
                ...createPaymentMethodInput,
                userId,
                isDefault,
            },
        });
    }
    async findAllPaymentMethods(userId, userRole) {
        const where = userRole !== 'ADMIN' ? { userId } : {};
        return this.prisma.paymentMethod.findMany({
            where,
            select: {
                id: true,
                type: true,
                provider: true,
                lastFour: true,
                expiryDate: true,
                isDefault: true,
                createdAt: true,
                updatedAt: true,
                user: userRole === 'ADMIN' ? {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                } : false,
            },
        });
    }
    async findOnePaymentMethod(id, userId, userRole) {
        const where = userRole !== 'ADMIN' ? { id, userId } : { id };
        const paymentMethod = await this.prisma.paymentMethod.findFirst({
            where,
            select: {
                id: true,
                type: true,
                provider: true,
                lastFour: true,
                expiryDate: true,
                isDefault: true,
                createdAt: true,
                updatedAt: true,
                user: userRole === 'ADMIN' ? {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                } : false,
            },
        });
        if (!paymentMethod) {
            throw new Error('Payment method not found');
        }
        return paymentMethod;
    }
    async updatePaymentMethod(id, updatePaymentMethodInput, userId, userRole) {
        const existingMethod = await this.prisma.paymentMethod.findUnique({
            where: { id },
        });
        if (!existingMethod) {
            throw new Error('Payment method not found');
        }
        if (userRole !== 'ADMIN' && existingMethod.userId !== userId) {
            throw new common_1.ForbiddenException('Cannot update other users payment methods');
        }
        if (updatePaymentMethodInput.isDefault) {
            await this.prisma.paymentMethod.updateMany({
                where: { userId: existingMethod.userId },
                data: { isDefault: false },
            });
        }
        return this.prisma.paymentMethod.update({
            where: { id },
            data: updatePaymentMethodInput,
            select: {
                id: true,
                type: true,
                provider: true,
                lastFour: true,
                expiryDate: true,
                isDefault: true,
                createdAt: true,
                updatedAt: true,
            },
        });
    }
    async removePaymentMethod(id, userId, userRole) {
        const existingMethod = await this.prisma.paymentMethod.findUnique({
            where: { id },
        });
        if (!existingMethod) {
            throw new Error('Payment method not found');
        }
        if (userRole !== 'ADMIN' && existingMethod.userId !== userId) {
            throw new common_1.ForbiddenException('Cannot delete other users payment methods');
        }
        const paymentCount = await this.prisma.payment.count({
            where: { paymentMethodId: id },
        });
        if (paymentCount > 0) {
            throw new common_1.ForbiddenException('Cannot delete payment method that has been used in payments');
        }
        return this.prisma.paymentMethod.delete({
            where: { id },
            select: {
                id: true,
                type: true,
                provider: true,
                lastFour: true,
                isDefault: true,
            },
        });
    }
    async processPayment(processPaymentInput, userId, userRole) {
        const order = await this.prisma.order.findUnique({
            where: { id: processPaymentInput.orderId },
            include: { user: true },
        });
        if (!order) {
            throw new Error('Order not found');
        }
        if (userRole !== 'ADMIN' && order.userId !== userId) {
            throw new common_1.ForbiddenException('Cannot pay for other users orders');
        }
        if (order.status !== 'PENDING' && order.status !== 'CONFIRMED') {
            throw new common_1.ForbiddenException('Order cannot be paid for in current status');
        }
        const paymentMethod = await this.prisma.paymentMethod.findUnique({
            where: { id: processPaymentInput.paymentMethodId },
        });
        if (!paymentMethod) {
            throw new Error('Payment method not found');
        }
        if (paymentMethod.userId !== order.userId) {
            throw new common_1.ForbiddenException('Payment method does not belong to order owner');
        }
        const existingPayment = await this.prisma.payment.findFirst({
            where: {
                orderId: processPaymentInput.orderId,
                status: 'COMPLETED',
            },
        });
        if (existingPayment) {
            throw new common_1.ForbiddenException('Order already paid for');
        }
        const payment = await this.prisma.payment.create({
            data: {
                amount: order.totalAmount,
                paymentMethodId: processPaymentInput.paymentMethodId,
                orderId: processPaymentInput.orderId,
                status: 'PENDING',
                transactionId: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            },
            include: {
                paymentMethod: true,
                order: true,
            },
        });
        const paymentSuccessful = Math.random() > 0.1;
        const updatedPayment = await this.prisma.payment.update({
            where: { id: payment.id },
            data: {
                status: paymentSuccessful ? 'COMPLETED' : 'FAILED',
            },
            include: {
                paymentMethod: true,
                order: true,
            },
        });
        if (paymentSuccessful) {
            await this.prisma.order.update({
                where: { id: processPaymentInput.orderId },
                data: { status: 'CONFIRMED' },
            });
        }
        return updatedPayment;
    }
    async findPaymentsByOrder(orderId, userId, userRole) {
        const where = userId && userRole !== 'ADMIN' ?
            { orderId, order: { userId } } :
            { orderId };
        return this.prisma.payment.findMany({
            where,
            include: {
                paymentMethod: {
                    select: {
                        id: true,
                        type: true,
                        provider: true,
                        lastFour: true,
                    },
                },
                order: {
                    select: {
                        id: true,
                        orderNumber: true,
                        status: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }
};
exports.PaymentService = PaymentService;
exports.PaymentService = PaymentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PaymentService);
//# sourceMappingURL=payment.service.js.map