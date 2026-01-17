import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class AnalyticsService {
  constructor(private dataSource: DataSource) {}

  async vendorOutstanding() {
    return this.dataSource.query(`
      SELECT 
        v.id AS vendorId,
        v.name AS vendorName,
        SUM(po.totalAmount) - COALESCE(SUM(p.amount), 0) AS outstanding
      FROM vendors v
      JOIN purchase_orders po ON po.vendorId = v.id
      LEFT JOIN payments p 
        ON p.purchaseOrderId = po.id 
        AND p.deletedAt IS NULL
      GROUP BY v.id, v.name
    `);
  }
}
