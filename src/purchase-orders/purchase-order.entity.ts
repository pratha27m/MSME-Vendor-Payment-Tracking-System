import {
  Entity, PrimaryGeneratedColumn, Column,
  ManyToOne, OneToMany, DeleteDateColumn
} from 'typeorm';
import { Vendor } from '../vendors/vendor.entity';
import { POStatus } from '../common/enums/po-status.enum';
import { PurchaseOrderItem } from './po-item.entity';
import { Payment } from '../payments/payment.entity';

@Entity('purchase_orders')
export class PurchaseOrder {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  poNumber: string;

  @ManyToOne(() => Vendor, vendor => vendor.purchaseOrders)
  vendor: Vendor;

  @Column()
  poDate: Date;

  @Column()
  dueDate: Date;

  @Column('decimal')
  totalAmount: number;

  @Column({ type: 'enum', enum: POStatus })
  status: POStatus;

  @OneToMany(() => PurchaseOrderItem, item => item.purchaseOrder, { cascade: true })
  items: PurchaseOrderItem[];

  @OneToMany(() => Payment, payment => payment.purchaseOrder)
  payments: Payment[];

  @DeleteDateColumn()
  deletedAt: Date;
}