import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { Vendor } from './vendors/vendor.entity';
import { PurchaseOrder } from './purchase-orders/purchase-order.entity';
import { PurchaseOrderItem } from './purchase-orders/po-item.entity';
import { Payment } from './payments/payment.entity';

import { VendorsService } from './vendors/vendors.service';
import { VendorsController } from './vendors/vendors.controller';

import { PurchaseOrdersService } from './purchase-orders/purchase-orders.service';
import { PurchaseOrdersController } from './purchase-orders/purchase-orders.controller';

import { PaymentsService } from './payments/payments.service';
import { PaymentsController } from './payments/payments.controller';

import { AnalyticsService } from './analytics/analytics.service';
import { AnalyticsController } from './analytics/analytics.controller';

import { AuthService } from './auth/auth.service';
import { AuthController } from './auth/auth.controller';
import { JwtStrategy } from './auth/jwt.strategy';

@Module({
  imports: [
    TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: '1965',
  database: 'msme_db',
  autoLoadEntities: true,
  synchronize: false, // dev only
}),
    TypeOrmModule.forFeature([
      Vendor,
      PurchaseOrder,
      PurchaseOrderItem,
      Payment,
    ]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secret123',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [
    VendorsController,
    PurchaseOrdersController,
    PaymentsController,
    AnalyticsController,
    AuthController,
  ],
  providers: [
    VendorsService,
    PurchaseOrdersService,
    PaymentsService,
    AnalyticsService,
    AuthService,
    JwtStrategy,
  ],
})
export class AppModule {}
