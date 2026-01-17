import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, DeleteDateColumn } from 'typeorm';
import { PurchaseOrder } from '../purchase-orders/purchase-order.entity';
import { PaymentMethod } from '../common/enums/payment-method.enum';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  paymentReference: string;

  @ManyToOne(() => PurchaseOrder, po => po.payments)
  purchaseOrder: PurchaseOrder;

  @Column()
  paymentDate: Date;

  @Column('decimal')
  amount: number;

  @Column({ type: 'enum', enum: PaymentMethod })
  paymentMethod: PaymentMethod;

  @DeleteDateColumn()
  deletedAt: Date;
}
