import { IsEmail, IsString, MinLength, IsOptional, IsIn } from 'class-validator';

export class LoginInput {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}

export class RegisterInput {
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

export class UserResponse {
  id: string;
  email: string;
  name: string;
  role: string;
  country: string;
}

export class AuthResponse {
  access_token: string;
  user: UserResponse;
}
