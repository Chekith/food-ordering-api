import { Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController, PaymentProcessController } from './payment.controller';

@Module({
  controllers: [PaymentController, PaymentProcessController],
  providers: [PaymentService],
  exports: [PaymentService],
})
export class PaymentModule {}
