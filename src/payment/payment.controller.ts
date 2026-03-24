import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { CreatePaymentMethodInput, UpdatePaymentMethodInput, ProcessPaymentInput } from './dto/payment.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('payment-methods')
export class PaymentController {
  constructor(private paymentService: PaymentService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll(@Request() req) {
    const user = req.user;
    return this.paymentService.findAllPaymentMethods(user.id, user.role);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string, @Request() req) {
    const user = req.user;
    return this.paymentService.findOnePaymentMethod(id, user.id, user.role);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'MANAGER', 'MEMBER')
  async create(@Body() createPaymentMethodDto: CreatePaymentMethodInput, @Request() req) {
    const user = req.user;
    return this.paymentService.createPaymentMethod(createPaymentMethodDto, user.id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'MANAGER', 'MEMBER')
  async update(@Param('id') id: string, @Body() updatePaymentMethodDto: UpdatePaymentMethodInput, @Request() req) {
    const user = req.user;
    return this.paymentService.updatePaymentMethod(id, updatePaymentMethodDto, user.id, user.role);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'MANAGER', 'MEMBER')
  async remove(@Param('id') id: string, @Request() req) {
    const user = req.user;
    return this.paymentService.removePaymentMethod(id, user.id, user.role);
  }
}

@Controller('payments')
export class PaymentProcessController {
  constructor(private paymentService: PaymentService) {}

  @Post('process')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'MANAGER')
  async processPayment(@Body() processPaymentDto: ProcessPaymentInput, @Request() req) {
    const user = req.user;
    return this.paymentService.processPayment(processPaymentDto, user.id, user.role);
  }

  @Get('order/:orderId')
  @UseGuards(JwtAuthGuard)
  async findByOrder(@Param('orderId') orderId: string, @Request() req) {
    const user = req.user;
    return this.paymentService.findPaymentsByOrder(orderId, user.id, user.role);
  }
}
