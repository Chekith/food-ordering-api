import { IsEmail, IsString, IsOptional, IsIn, MinLength } from 'class-validator';

export class CreateUserInput {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  name: string;

  @IsOptional()
  @IsIn(['ADMIN', 'MANAGER', 'MEMBER'])
  role?: string;

  @IsOptional()
  @IsIn(['INDIA', 'AMERICA'])
  country?: string;
}

export class UpdateUserInput {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsIn(['ADMIN', 'MANAGER', 'MEMBER'])
  role?: string;

  @IsOptional()
  @IsIn(['INDIA', 'AMERICA'])
  country?: string;
}

export class UserResponse {
  id: string;
  email: string;
  name: string;
  role: string;
  country: string;
  createdAt: Date;
  updatedAt: Date;
}
