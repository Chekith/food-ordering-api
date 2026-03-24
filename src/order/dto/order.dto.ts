import { IsString, IsOptional, IsIn, IsNumber } from 'class-validator';

export class CreateOrderInput {
  @IsString()
  restaurantId: string;

  @IsString()
  deliveryAddress: string;
}

export class AddOrderItemInput {
  @IsString()
  menuItemId: string;

  @IsNumber()
  quantity: number;
}

export class OrderResponse {
  id: string;
  orderNumber: string;
  status: string;
  totalAmount: number;
  deliveryAddress: string;
  createdAt: Date;
  updatedAt: Date;
  restaurant: {
    id: string;
    name: string;
    description: string;
    address: string;
    country: string;
  };
  items: {
    id: string;
    quantity: number;
    price: number;
    menuItem: {
      id: string;
      name: string;
      description?: string;
      price: number;
      category: string;
    };
  }[];
}

export class OrderItemResponse {
  id: string;
  quantity: number;
  price: number;
  createdAt: Date;
  updatedAt: Date;
  order: {
    id: string;
    orderNumber: string;
    status: string;
  };
  menuItem: {
    id: string;
    name: string;
    description?: string;
    price: number;
    category: string;
  };
}
