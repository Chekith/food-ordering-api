import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderInput, AddOrderItemInput } from './dto/order.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll(@Request() req) {
    const user = req.user;
    return this.orderService.findAll(user.id, user.role);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string, @Request() req) {
    const user = req.user;
    return this.orderService.findOne(id, user.id, user.role);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(@Body() createOrderDto: CreateOrderInput, @Request() req) {
    const user = req.user;
    return this.orderService.createOrder(createOrderDto, user.id);
  }

  @Put(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'MANAGER')
  async updateStatus(@Param('id') id: string, @Body('status') status: string, @Request() req) {
    const user = req.user;
    return this.orderService.updateOrderStatus(id, status, user.id, user.role);
  }

  @Put(':id/cancel')
  @UseGuards(JwtAuthGuard)
  async cancel(@Param('id') id: string, @Request() req) {
    const user = req.user;
    return this.orderService.cancelOrder(id, user.id, user.role);
  }

  @Post(':id/items')
  @UseGuards(JwtAuthGuard)
  async addItem(@Param('id') orderId: string, @Body() addItemDto: AddOrderItemInput, @Request() req) {
    const user = req.user;
    return this.orderService.addOrderItem(orderId, addItemDto, user.id, user.role);
  }
}
