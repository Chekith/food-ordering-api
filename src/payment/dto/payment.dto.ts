import { IsString, IsOptional, IsIn, IsBoolean } from 'class-validator';

export class CreatePaymentMethodInput {
  @IsString()
  @IsIn(['credit_card', 'debit_card', 'paypal', 'upi'])
  type: string;

  @IsString()
  provider: string;

  @IsOptional()
  @IsString()
  lastFour?: string;

  @IsOptional()
  @IsString()
  expiryDate?: string;

  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}

export class UpdatePaymentMethodInput {
  @IsOptional()
  @IsString()
  @IsIn(['credit_card', 'debit_card', 'paypal', 'upi'])
  type?: string;

  @IsOptional()
  @IsString()
  provider?: string;

  @IsOptional()
  @IsString()
  lastFour?: string;

  @IsOptional()
  @IsString()
  expiryDate?: string;

  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}

export class ProcessPaymentInput {
  @IsString()
  orderId: string;

  @IsString()
  paymentMethodId: string;
}

export class PaymentMethodResponse {
  id: string;
  type: string;
  provider: string;
  lastFour?: string;
  expiryDate?: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class PaymentResponse {
  id: string;
  amount: number;
  status: string;
  transactionId?: string;
  createdAt: Date;
  updatedAt: Date;
  paymentMethod: {
    id: string;
    type: string;
    provider: string;
    lastFour?: string;
    isDefault: boolean;
  };
  order: {
    id: string;
    orderNumber: string;
    status: string;
    totalAmount: number;
  };
}
