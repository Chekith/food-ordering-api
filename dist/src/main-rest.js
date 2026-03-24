"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const app_rest_module_1 = require("./app-rest.module");
const common_1 = require("@nestjs/common");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_rest_module_1.AppModule);
    app.enableCors({
        origin: true,
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
    }));
    await app.listen(3000);
    console.log('🚀 Application is running on: http://localhost:3000');
    console.log('📚 Available endpoints:');
    console.log('   POST /auth/register - Register new user');
    console.log('   POST /auth/login - Login user');
    console.log('   GET  /restaurants - View restaurants');
    console.log('   POST /orders - Create order');
    console.log('   GET  /orders - View orders');
    console.log('   POST /payment-methods - Add payment method');
}
bootstrap();
//# sourceMappingURL=main-rest.js.map