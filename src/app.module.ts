import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './order.entity';
import { OrdersModule } from './orders/orders.module'; // Pastikan path ini benar

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '123456', // Pastikan ini sudah diganti password asli
      database: 'sablon_db',
      entities: [Order],
      synchronize: true,
    }),
    OrdersModule, // Pastikan ini terdaftar di sini
  ],
})
export class AppModule {}