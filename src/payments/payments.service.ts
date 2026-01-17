import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Payment } from './payment.entity';
import { PurchaseOrder } from '../purchase-orders/purchase-order.entity';
import { POStatus } from '../common/enums/po-status.enum';
import { PaymentMethod } from '../common/enums/payment-method.enum';

@Injectable()
export class PaymentsService {
  constructor(
    private dataSource: DataSource,
    @InjectRepository(Payment) private paymentRepo: Repository<Payment>,
    @InjectRepository(PurchaseOrder) private poRepo: Repository<PurchaseOrder>,
  ) {}

  async create(poId: number, amount: number, method: PaymentMethod) {
    return this.dataSource.transaction(async manager => {
      const po = await manager.findOne(PurchaseOrder, {
        where: { id: poId },
        relations: ['payments'],
      });

      if (!po) throw new NotFoundException('Purchase order not found');

      const alreadyPaid = po.payments.reduce(
        (sum, p) => sum + Number(p.amount),
        0,
      );

      const outstanding = po.totalAmount - alreadyPaid;

      if (amount <= 0 || amount > outstanding) {
        throw new BadRequestException('Payment exceeds outstanding amount');
      }

      const payment = manager.create(Payment, {
        paymentReference: this.generatePaymentRef(),
        purchaseOrder: po,
        amount,
        paymentMethod: method,
        paymentDate: new Date(),
      });

      await manager.save(payment);

      const totalPaid = alreadyPaid + amount;

      po.status =
        totalPaid === po.totalAmount
          ? POStatus.FULLY_PAID
          : POStatus.PARTIALLY_PAID;

      await manager.save(po);

      return payment;
    });
  }

  async findOne(id: number) {
    const payment = await this.paymentRepo.findOne({ where: { id } });
    if (!payment) throw new NotFoundException('Payment not found');
    return payment;
  }

  private generatePaymentRef(): string {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const seq = Math.floor(Math.random() * 1000);
    return `PAY-${date}-${seq}`;
  }
}
