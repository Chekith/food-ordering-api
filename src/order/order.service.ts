import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderInput, AddOrderItemInput } from './dto/order.dto';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}

  async createOrder(createOrderInput: CreateOrderInput, userId: string) {
    // Check country-based access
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

    // Country-based access control
    if (restaurant.country !== user.country) {
      throw new ForbiddenException('Cannot order from restaurant in different country');
    }

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    return this.prisma.order.create({
      data: {
        orderNumber,
        userId,
        status: 'PENDING',
        totalAmount: 0, // Will be updated when items are added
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

  async findAll(userId?: string, userRole?: string) {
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

  async findOne(id: string, userId?: string, userRole?: string) {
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

  async updateOrderStatus(id: string, status: string, userId?: string, userRole?: string) {
    // Check permissions
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!order) {
      throw new Error('Order not found');
    }

    // Members can only cancel their own orders
    if (userRole === 'MEMBER' && order.userId !== userId) {
      throw new ForbiddenException('Cannot modify other users orders');
    }

    // Members can only cancel orders
    if (userRole === 'MEMBER' && status !== 'CANCELLED') {
      throw new ForbiddenException('Members can only cancel orders');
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

  async addOrderItem(orderId: string, addOrderItemInput: AddOrderItemInput, userId?: string, userRole?: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { user: true },
    });

    if (!order) {
      throw new Error('Order not found');
    }

    // Check permissions
    if (userRole === 'MEMBER' && order.userId !== userId) {
      throw new ForbiddenException('Cannot modify other users orders');
    }

    // Only allow adding items to pending orders
    if (order.status !== 'PENDING') {
      throw new ForbiddenException('Cannot add items to orders that are not pending');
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

    // Update order total
    await this.updateOrderTotal(orderId);

    return orderItem;
  }

  async removeOrderItem(orderId: string, orderItemId: string, userId?: string, userRole?: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { user: true },
    });

    if (!order) {
      throw new Error('Order not found');
    }

    // Check permissions
    if (userRole === 'MEMBER' && order.userId !== userId) {
      throw new ForbiddenException('Cannot modify other users orders');
    }

    // Only allow removing items from pending orders
    if (order.status !== 'PENDING') {
      throw new ForbiddenException('Cannot remove items from orders that are not pending');
    }

    const orderItem = await this.prisma.orderItem.delete({
      where: { id: orderItemId },
      include: {
        menuItem: true,
      },
    });

    // Update order total
    await this.updateOrderTotal(orderId);

    return orderItem;
  }

  private async updateOrderTotal(orderId: string) {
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

  async cancelOrder(id: string, userId?: string, userRole?: string) {
    return this.updateOrderStatus(id, 'CANCELLED', userId, userRole);
  }
}
