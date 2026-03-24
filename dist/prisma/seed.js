"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('Start seeding...');
    const adminPassword = await bcrypt.hash('admin123', 10);
    const managerPassword = await bcrypt.hash('manager123', 10);
    const memberPassword = await bcrypt.hash('member123', 10);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@foodapp.com' },
        update: {},
        create: {
            email: 'admin@foodapp.com',
            password: adminPassword,
            name: 'System Admin',
            role: 'ADMIN',
            country: 'INDIA',
        },
    });
    const managerIndia = await prisma.user.upsert({
        where: { email: 'manager.india@foodapp.com' },
        update: {},
        create: {
            email: 'manager.india@foodapp.com',
            password: managerPassword,
            name: 'India Manager',
            role: 'MANAGER',
            country: 'INDIA',
        },
    });
    const managerAmerica = await prisma.user.upsert({
        where: { email: 'manager.america@foodapp.com' },
        update: {},
        create: {
            email: 'manager.america@foodapp.com',
            password: managerPassword,
            name: 'America Manager',
            role: 'MANAGER',
            country: 'AMERICA',
        },
    });
    const memberIndia = await prisma.user.upsert({
        where: { email: 'member.india@foodapp.com' },
        update: {},
        create: {
            email: 'member.india@foodapp.com',
            password: memberPassword,
            name: 'India Member',
            role: 'MEMBER',
            country: 'INDIA',
        },
    });
    const memberAmerica = await prisma.user.upsert({
        where: { email: 'member.america@foodapp.com' },
        update: {},
        create: {
            email: 'member.america@foodapp.com',
            password: memberPassword,
            name: 'America Member',
            role: 'MEMBER',
            country: 'AMERICA',
        },
    });
    console.log('Users created');
    const restaurant1 = await prisma.restaurant.create({
        data: {
            name: 'Spice Garden',
            description: 'Authentic Indian cuisine with modern twist',
            address: '123 MG Road, Bangalore, India',
            country: 'INDIA',
            phone: '+91-80-12345678',
            email: 'spicegarden@foodapp.com',
        },
    });
    const restaurant2 = await prisma.restaurant.create({
        data: {
            name: 'Delhi Darbar',
            description: 'Traditional North Indian dishes',
            address: '456 Connaught Place, New Delhi, India',
            country: 'INDIA',
            phone: '+91-11-87654321',
            email: 'delhidarbar@foodapp.com',
        },
    });
    const restaurant3 = await prisma.restaurant.create({
        data: {
            name: 'Burger Paradise',
            description: 'Gourmet burgers and American classics',
            address: '789 Broadway, New York, NY, USA',
            country: 'AMERICA',
            phone: '+1-212-555-0123',
            email: 'burgerparadise@foodapp.com',
        },
    });
    const restaurant4 = await prisma.restaurant.create({
        data: {
            name: 'Pizza Heaven',
            description: 'Authentic Italian pizza with American favorites',
            address: '321 Sunset Blvd, Los Angeles, CA, USA',
            country: 'AMERICA',
            phone: '+1-310-555-0456',
            email: 'pizzaheaven@foodapp.com',
        },
    });
    console.log('Restaurants created');
    await prisma.menuItem.createMany({
        data: [
            {
                name: 'Butter Chicken',
                description: 'Tender chicken in creamy tomato sauce',
                price: 350,
                category: 'Main Course',
                available: true,
                restaurantId: restaurant1.id,
            },
            {
                name: 'Paneer Tikka',
                description: 'Grilled cottage cheese with spices',
                price: 280,
                category: 'Starter',
                available: true,
                restaurantId: restaurant1.id,
            },
            {
                name: 'Biryani',
                description: 'Fragrant rice with aromatic spices and meat',
                price: 380,
                category: 'Main Course',
                available: true,
                restaurantId: restaurant1.id,
            },
            {
                name: 'Naan',
                description: 'Traditional Indian bread',
                price: 60,
                category: 'Bread',
                available: true,
                restaurantId: restaurant1.id,
            },
            {
                name: 'Dal Makhani',
                description: 'Creamy black lentils with butter',
                price: 220,
                category: 'Main Course',
                available: true,
                restaurantId: restaurant2.id,
            },
            {
                name: 'Samosa',
                description: 'Crispy pastry with potato filling',
                price: 80,
                category: 'Starter',
                available: true,
                restaurantId: restaurant2.id,
            },
            {
                name: 'Chole Bhature',
                description: 'Spicy chickpeas with fried bread',
                price: 180,
                category: 'Main Course',
                available: true,
                restaurantId: restaurant2.id,
            },
        ],
    });
    await prisma.menuItem.createMany({
        data: [
            {
                name: 'Classic Cheeseburger',
                description: 'Beef patty with cheese, lettuce, tomato',
                price: 12.99,
                category: 'Burger',
                available: true,
                restaurantId: restaurant3.id,
            },
            {
                name: 'BBQ Bacon Burger',
                description: 'Beef patty with bacon, BBQ sauce, onion rings',
                price: 15.99,
                category: 'Burger',
                available: true,
                restaurantId: restaurant3.id,
            },
            {
                name: 'Chicken Wings',
                description: 'Crispy wings with buffalo sauce',
                price: 10.99,
                category: 'Appetizer',
                available: true,
                restaurantId: restaurant3.id,
            },
            {
                name: 'Loaded Fries',
                description: 'French fries with cheese, bacon, sour cream',
                price: 8.99,
                category: 'Side',
                available: true,
                restaurantId: restaurant3.id,
            },
            {
                name: 'Margherita Pizza',
                description: 'Fresh tomatoes, mozzarella, basil',
                price: 14.99,
                category: 'Pizza',
                available: true,
                restaurantId: restaurant4.id,
            },
            {
                name: 'Pepperoni Pizza',
                description: 'Classic pepperoni with mozzarella',
                price: 16.99,
                category: 'Pizza',
                available: true,
                restaurantId: restaurant4.id,
            },
            {
                name: 'Caesar Salad',
                description: 'Romaine lettuce, parmesan, croutons',
                price: 9.99,
                category: 'Salad',
                available: true,
                restaurantId: restaurant4.id,
            },
            {
                name: 'Garlic Bread',
                description: 'Toasted bread with garlic butter',
                price: 6.99,
                category: 'Appetizer',
                available: true,
                restaurantId: restaurant4.id,
            },
        ],
    });
    console.log('Menu items created');
    await prisma.paymentMethod.createMany({
        data: [
            {
                type: 'credit_card',
                provider: 'visa',
                lastFour: '1234',
                expiryDate: '12/25',
                isDefault: true,
                userId: memberIndia.id,
            },
            {
                type: 'credit_card',
                provider: 'mastercard',
                lastFour: '5678',
                expiryDate: '08/24',
                isDefault: false,
                userId: memberIndia.id,
            },
            {
                type: 'credit_card',
                provider: 'visa',
                lastFour: '9012',
                expiryDate: '03/26',
                isDefault: true,
                userId: memberAmerica.id,
            },
        ],
    });
    console.log('Payment methods created');
    console.log('Seeding finished.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map