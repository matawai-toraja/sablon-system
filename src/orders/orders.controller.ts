import { Controller, Post, Body, Get } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post() // Untuk mengirim data (seperti yang sudah berhasil Anda lakukan)
  create(@Body() orderData: any) {
    return this.ordersService.create(orderData);
  }

  @Get() // TAMBAHKAN BAGIAN INI untuk melihat data
  findAll() {
    return this.ordersService.findAll();
  }
}