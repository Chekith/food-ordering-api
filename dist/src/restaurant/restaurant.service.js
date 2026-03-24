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
exports.RestaurantService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let RestaurantService = class RestaurantService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createRestaurantInput) {
        return this.prisma.restaurant.create({
            data: createRestaurantInput,
            include: {
                menuItems: true,
            },
        });
    }
    async findAll(user) {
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
    async findOne(id, user) {
        const restaurant = await this.prisma.restaurant.findUnique({
            where: { id },
            include: {
                menuItems: {
                    where: { available: true },
                },
            },
        });
        if (user && restaurant && restaurant.country !== user.country) {
            throw new Error('Access denied: Restaurant not available in your country');
        }
        return restaurant;
    }
    async update(id, updateRestaurantInput) {
        return this.prisma.restaurant.update({
            where: { id },
            data: updateRestaurantInput,
            include: {
                menuItems: true,
            },
        });
    }
    async remove(id) {
        return this.prisma.restaurant.delete({
            where: { id },
        });
    }
    async createMenuItem(restaurantId, menuItemData) {
        return this.prisma.menuItem.create({
            data: {
                ...menuItemData,
                restaurantId,
            },
        });
    }
    async updateMenuItem(id, menuItemData) {
        return this.prisma.menuItem.update({
            where: { id },
            data: menuItemData,
        });
    }
    async removeMenuItem(id) {
        return this.prisma.menuItem.delete({
            where: { id },
        });
    }
};
exports.RestaurantService = RestaurantService;
exports.RestaurantService = RestaurantService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RestaurantService);
//# sourceMappingURL=restaurant.service.js.map