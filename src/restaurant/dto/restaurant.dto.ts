import { IsString, IsOptional, IsIn, IsNumber } from 'class-validator';

export class CreateRestaurantInput {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsString()
  address: string;

  @IsString()
  @IsIn(['INDIA', 'AMERICA'])
  country: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  email?: string;
}

export class UpdateRestaurantInput {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  @IsIn(['INDIA', 'AMERICA'])
  country?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  email?: string;
}

export class CreateMenuItemInput {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  price: number;

  @IsString()
  @IsIn(['Appetizer', 'Main Course', 'Dessert', 'Beverage', 'Bread', 'Side', 'Salad', 'Pizza', 'Burger'])
  category: string;

  @IsOptional()
  @IsIn([true, false])
  available?: boolean;
}

export class UpdateMenuItemInput {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsString()
  @IsIn(['Appetizer', 'Main Course', 'Dessert', 'Beverage', 'Bread', 'Side', 'Salad', 'Pizza', 'Burger'])
  category?: string;

  @IsOptional()
  @IsIn([true, false])
  available?: boolean;
}

export class RestaurantResponse {
  id: string;
  name: string;
  description: string;
  address: string;
  country: string;
  phone?: string;
  email?: string;
  createdAt: Date;
  updatedAt: Date;
}

export class MenuItemResponse {
  id: string;
  name: string;
  description?: string;
  price: number;
  category: string;
  available: boolean;
  restaurantId: string;
  createdAt: Date;
  updatedAt: Date;
}
