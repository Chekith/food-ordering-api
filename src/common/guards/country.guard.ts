import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';

@Injectable()
export class CountryGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    
    if (!user || !user.country) {
      throw new ForbiddenException('User country not specified');
    }

    // For now, allow access if user has a country
    // In a real app, you might want to check specific country permissions
    return true;
  }
}
