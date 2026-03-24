import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RbacGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('Authentication required');
    }

    // Check role-based access
    const hasRole = requiredRoles.some((role) => user.role === role);
    if (!hasRole) {
      throw new ForbiddenException('Insufficient permissions');
    }

    // Check country-based access (Re-BAC)
    return this.checkCountryAccess(context, user);
  }

  private checkCountryAccess(context: ExecutionContext, user: any): boolean {
    const request = context.switchToHttp().getRequest();
    const method = request.method;
    const url = request.url;
    const body = request.body;

    // For restaurant operations
    if (url.includes('/restaurants') || url.includes('/menu-items')) {
      // Managers can only access restaurants in their country
      if (user.role === 'MANAGER') {
        // For creating restaurants
        if (method === 'POST' && body?.input?.country) {
          if (body.input.country !== user.country) {
            throw new ForbiddenException('Managers can only create restaurants in their own country');
          }
        }

        // For updating restaurants
        if (method === 'PUT' || method === 'PATCH') {
          // This would need to check the existing restaurant's country
          // For now, we'll allow it and let the service layer handle it
        }
      }
    }

    // For order operations
    if (url.includes('/orders')) {
      // Users can only create orders from restaurants in their country
      if (method === 'POST' && body?.input?.restaurantId) {
        // This would need to check the restaurant's country
        // For now, we'll allow it and let the service layer handle it
      }
    }

    return true;
  }
}
