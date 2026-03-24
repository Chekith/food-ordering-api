import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { CreateRestaurantInput, UpdateRestaurantInput } from './dto/restaurant.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('restaurants')
export class RestaurantController {
  constructor(private restaurantService: RestaurantService) {}

  @Get()
  async findAll(@Request() req) {
    const user = req.user;
    return this.restaurantService.findAll(user);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req) {
    const user = req.user;
    return this.restaurantService.findOne(id, user);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'MANAGER')
  async create(@Body() createRestaurantDto: CreateRestaurantInput, @Request() req) {
    const user = req.user;
    return this.restaurantService.create(createRestaurantDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'MANAGER')
  async update(@Param('id') id: string, @Body() updateRestaurantDto: UpdateRestaurantInput) {
    return this.restaurantService.update(id, updateRestaurantDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async remove(@Param('id') id: string) {
    return this.restaurantService.remove(id);
  }
}
