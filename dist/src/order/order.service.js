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
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let OrderService = class OrderService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createOrder(createOrderInput, userId) {
        const restaurant = await this.prisma.restaurant.findUnique({
            where: { id: createOrderInput.restaurantId },
        });
        if (!restaurant) {
            throw new Error('Restaurant not found');
        }
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
        });
        if (!user) {
            throw new Error('User not found');
        }
        if (restaurant.country !== user.country) {
            throw new common_1.ForbiddenException('Cannot order from restaurant in different country');
        }
        const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        return this.prisma.order.create({
            data: {
                orderNumber,
                userId,
                status: 'PENDING',
                totalAmount: 0,
                deliveryAddress: createOrderInput.deliveryAddress,
                restaurantId: createOrderInput.restaurantId,
            },
            include: {
                items: true,
                restaurant: true,
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });
    }
    async findAll(userId, userRole) {
        const where = userId && userRole !== 'ADMIN' ? { userId } : {};
        return this.prisma.order.findMany({
            where,
            include: {
                items: {
                    include: {
                        menuItem: true,
                    },
                },
                restaurant: true,
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }
    async findOne(id, userId, userRole) {
        const where = userId && userRole !== 'ADMIN' ? { id, userId } : { id };
        const order = await this.prisma.order.findFirst({
            where,
            include: {
                items: {
                    include: {
                        menuItem: true,
                    },
                },
                restaurant: true,
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                payments: true,
            },
        });
        if (!order) {
            throw new Error('Order not found');
        }
        return order;
    }
    async updateOrderStatus(id, status, userId, userRole) {
        const order = await this.prisma.order.findUnique({
            where: { id },
            include: { user: true },
        });
        if (!order) {
            throw new Error('Order not found');
        }
        if (userRole === 'MEMBER' && order.userId !== userId) {
            throw new common_1.ForbiddenException('Cannot modify other users orders');
        }
        if (userRole === 'MEMBER' && status !== 'CANCELLED') {
            throw new common_1.ForbiddenException('Members can only cancel orders');
        }
        return this.prisma.order.update({
            where: { id },
            data: { status },
            include: {
                items: {
                    include: {
                        menuItem: true,
                    },
                },
                restaurant: true,
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });
    }
    async addOrderItem(orderId, addOrderItemInput, userId, userRole) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: { user: true },
        });
        if (!order) {
            throw new Error('Order not found');
        }
        if (userRole === 'MEMBER' && order.userId !== userId) {
            throw new common_1.ForbiddenException('Cannot modify other users orders');
        }
        if (order.status !== 'PENDING') {
            throw new common_1.ForbiddenException('Cannot add items to orders that are not pending');
        }
        const menuItem = await this.prisma.menuItem.findUnique({
            where: { id: addOrderItemInput.menuItemId },
        });
        if (!menuItem) {
            throw new Error('Menu item not found');
        }
        const orderItem = await this.prisma.orderItem.create({
            data: {
                orderId,
                menuItemId: addOrderItemInput.menuItemId,
                quantity: addOrderItemInput.quantity,
                price: menuItem.price,
            },
            include: {
                menuItem: true,
            },
        });
        await this.updateOrderTotal(orderId);
        return orderItem;
    }
    async removeOrderItem(orderId, orderItemId, userId, userRole) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: { user: true },
        });
        if (!order) {
            throw new Error('Order not found');
        }
        if (userRole === 'MEMBER' && order.userId !== userId) {
            throw new common_1.ForbiddenException('Cannot modify other users orders');
        }
        if (order.status !== 'PENDING') {
            throw new common_1.ForbiddenException('Cannot remove items from orders that are not pending');
        }
        const orderItem = await this.prisma.orderItem.delete({
            where: { id: orderItemId },
            include: {
                menuItem: true,
            },
        });
        await this.updateOrderTotal(orderId);
        return orderItem;
    }
    async updateOrderTotal(orderId) {
        const orderItems = await this.prisma.orderItem.findMany({
            where: { orderId },
        });
        const totalAmount = orderItems.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
        await this.prisma.order.update({
            where: { id: orderId },
            data: { totalAmount },
        });
    }
    async cancelOrder(id, userId, userRole) {
        return this.updateOrderStatus(id, 'CANCELLED', userId, userRole);
    }
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrderService);
//# sourceMappingURL=order.service.js.map