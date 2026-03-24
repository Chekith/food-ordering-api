import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentMethodInput, UpdatePaymentMethodInput, ProcessPaymentInput } from './dto/payment.dto';

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

  async createPaymentMethod(createPaymentMethodInput: CreatePaymentMethodInput, userId: string) {
    // If this is the first payment method, make it default
    const existingMethods = await this.prisma.paymentMethod.findMany({
      where: { userId },
    });

    const isDefault = existingMethods.length === 0 || createPaymentMethodInput.isDefault;

    // If setting as default, unset other default methods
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

  async findAllPaymentMethods(userId: string, userRole?: string) {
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

  async findOnePaymentMethod(id: string, userId: string, userRole?: string) {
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

  async updatePaymentMethod(id: string, updatePaymentMethodInput: UpdatePaymentMethodInput, userId: string, userRole?: string) {
    // Check permissions
    const existingMethod = await this.prisma.paymentMethod.findUnique({
      where: { id },
    });

    if (!existingMethod) {
      throw new Error('Payment method not found');
    }

    if (userRole !== 'ADMIN' && existingMethod.userId !== userId) {
      throw new ForbiddenException('Cannot update other users payment methods');
    }

    // If setting as default, unset other default methods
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

  async removePaymentMethod(id: string, userId: string, userRole?: string) {
    // Check permissions
    const existingMethod = await this.prisma.paymentMethod.findUnique({
      where: { id },
    });

    if (!existingMethod) {
      throw new Error('Payment method not found');
    }

    if (userRole !== 'ADMIN' && existingMethod.userId !== userId) {
      throw new ForbiddenException('Cannot delete other users payment methods');
    }

    // Check if payment method is used in any payments
    const paymentCount = await this.prisma.payment.count({
      where: { paymentMethodId: id },
    });

    if (paymentCount > 0) {
      throw new ForbiddenException('Cannot delete payment method that has been used in payments');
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

  async processPayment(processPaymentInput: ProcessPaymentInput, userId: string, userRole?: string) {
    // Check permissions
    const order = await this.prisma.order.findUnique({
      where: { id: processPaymentInput.orderId },
      include: { user: true },
    });

    if (!order) {
      throw new Error('Order not found');
    }

    if (userRole !== 'ADMIN' && order.userId !== userId) {
      throw new ForbiddenException('Cannot pay for other users orders');
    }

    // Check if order can be paid for
    if (order.status !== 'PENDING' && order.status !== 'CONFIRMED') {
      throw new ForbiddenException('Order cannot be paid for in current status');
    }

    // Check if payment method belongs to user
    const paymentMethod = await this.prisma.paymentMethod.findUnique({
      where: { id: processPaymentInput.paymentMethodId },
    });

    if (!paymentMethod) {
      throw new Error('Payment method not found');
    }

    if (paymentMethod.userId !== order.userId) {
      throw new ForbiddenException('Payment method does not belong to order owner');
    }

    // Check if order already has a completed payment
    const existingPayment = await this.prisma.payment.findFirst({
      where: {
        orderId: processPaymentInput.orderId,
        status: 'COMPLETED',
      },
    });

    if (existingPayment) {
      throw new ForbiddenException('Order already paid for');
    }

    // Create payment record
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

    // Simulate payment processing (in real app, integrate with payment gateway)
    const paymentSuccessful = Math.random() > 0.1; // 90% success rate for demo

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

    // Update order status if payment successful
    if (paymentSuccessful) {
      await this.prisma.order.update({
        where: { id: processPaymentInput.orderId },
        data: { status: 'CONFIRMED' },
      });
    }

    return updatedPayment;
  }

  async findPaymentsByOrder(orderId: string, userId?: string, userRole?: string) {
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
}
