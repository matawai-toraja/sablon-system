import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../order.entity'; // Pastikan path benar

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
  ) {}

async create(orderData: any): Promise<Order> {
  const newOrder = this.ordersRepository.create(orderData as any); // Tambahkan 'as any'
  return await this.ordersRepository.save(newOrder as any); // Tambahkan 'as any'
}

  async findAll(): Promise<Order[]> {
    return await this.ordersRepository.find();
  }
}