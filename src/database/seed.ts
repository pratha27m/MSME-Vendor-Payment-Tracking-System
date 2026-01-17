import { DataSource } from 'typeorm';
import { Vendor } from '../vendors/vendor.entity';
import { PurchaseOrder } from '../purchase-orders/purchase-order.entity';
import { Payment } from '../payments/payment.entity';
import { VendorStatus } from '../common/enums/vendor-status.enum';
import { POStatus } from '../common/enums/po-status.enum';
import { PaymentMethod } from '../common/enums/payment-method.enum';

export async function seedDatabase(dataSource: DataSource) {
  const vendorRepo = dataSource.getRepository(Vendor);
  const poRepo = dataSource.getRepository(PurchaseOrder);
  const paymentRepo = dataSource.getRepository(Payment);

  const vendors = await vendorRepo.save([
    { name: 'Vendor A', email: 'a@test.com', paymentTerms: 30, status: VendorStatus.ACTIVE },
    { name: 'Vendor B', email: 'b@test.com', paymentTerms: 15, status: VendorStatus.ACTIVE },
    { name: 'Vendor C', email: 'c@test.com', paymentTerms: 45, status: VendorStatus.ACTIVE },
    { name: 'Vendor D', email: 'd@test.com', paymentTerms: 60, status: VendorStatus.INACTIVE },
    { name: 'Vendor E', email: 'e@test.com', paymentTerms: 7, status: VendorStatus.ACTIVE },
  ]);

  const po = await poRepo.save({
    poNumber: 'PO-SEED-001',
    vendor: vendors[0],
    poDate: new Date(),
    dueDate: new Date(),
    totalAmount: 10000,
    status: POStatus.PARTIALLY_PAID,
    items: [],
  });

  await paymentRepo.save({
    paymentReference: 'PAY-SEED-001',
    purchaseOrder: po,
    paymentDate: new Date(),
    amount: 4000,
    paymentMethod: PaymentMethod.UPI,
  });

  console.log('✅ Seed data inserted');
}
