import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Vendor } from './vendors/vendor.entity';
import { PurchaseOrder } from './purchase-orders/purchase-order.entity';
import { PurchaseOrderItem } from './purchase-orders/po-item.entity';
import { Payment } from './payments/payment.entity';

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "1965",
  database: "msme_db",
  synchronize: false,
  logging: true,
  entities: [Vendor, PurchaseOrder, PurchaseOrderItem, Payment],
  migrations: ['src/database/migrations/*.ts'],
  subscribers: [],
});


