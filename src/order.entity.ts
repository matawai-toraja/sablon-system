import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  customerName: string;

  @Column()
  phoneNumber: string;

  @Column()
  designUrl: string; // Menyimpan link file gambar desain

  @Column({ default: 'PENDING' })
  status: string; // PENDING, PRINTING, FINISHED

  @Column('int')
  quantity: number;

  @CreateDateColumn()
  createdAt: Date;
}