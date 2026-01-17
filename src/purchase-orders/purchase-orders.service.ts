import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PurchaseOrder } from './purchase-order.entity';
import { CreatePurchaseOrderDto } from './dto/create-po.dto';

@Injectable()
export class PurchaseOrdersService {
  constructor(
    @InjectRepository(PurchaseOrder)
    private readonly poRepo: Repository<PurchaseOrder>,
  ) {}

  create(dto: CreatePurchaseOrderDto) {
    const po = this.poRepo.create({
      poNumber: dto.poNumber,
      poDate: new Date(dto.poDate),
      dueDate: new Date(dto.dueDate),
      totalAmount: dto.totalAmount,
      status: dto.status,
      vendor: { id: dto.vendorId } as any,
    });

    return this.poRepo.save(po);
  }

  findAll() {
    return this.poRepo.find({ relations: ['vendor'] });
  }
}
