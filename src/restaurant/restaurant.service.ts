import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRestaurantInput, UpdateRestaurantInput } from './dto/restaurant.dto';

@Injectable()
export class RestaurantService {
  constructor(private prisma: PrismaService) {}

  async create(createRestaurantInput: CreateRestaurantInput) {
    return this.prisma.restaurant.create({
      data: createRestaurantInput,
      include: {
        menuItems: true,
      },
    });
  }

  async findAll(user?: any) {
    // If user is provided, filter by country (Re-BAC)
    const where = user ? { country: user.country } : {};
    
    return this.prisma.restaurant.findMany({
      where,
      include: {
        menuItems: {
          where: { available: true },
        },
      },
    });
  }

  async findOne(id: string, user?: any) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id },
      include: {
        menuItems: {
          where: { available: true },
        },
      },
    });

    // Country-based access control
    if (user && restaurant && restaurant.country !== user.country) {
      throw new Error('Access denied: Restaurant not available in your country');
    }

    return restaurant;
  }

  async update(id: string, updateRestaurantInput: UpdateRestaurantInput) {
    return this.prisma.restaurant.update({
      where: { id },
      data: updateRestaurantInput,
      include: {
        menuItems: true,
      },
    });
  }

  async remove(id: string) {
    return this.prisma.restaurant.delete({
      where: { id },
    });
  }

  async createMenuItem(restaurantId: string, menuItemData: any) {
    return this.prisma.menuItem.create({
      data: {
        ...menuItemData,
        restaurantId,
      },
    });
  }

  async updateMenuItem(id: string, menuItemData: any) {
    return this.prisma.menuItem.update({
      where: { id },
      data: menuItemData,
    });
  }

  async removeMenuItem(id: string) {
    return this.prisma.menuItem.delete({
      where: { id },
    });
  }
}
