import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vendor } from './vendor.entity';
import { CreateVendorDto } from './dto/create-vendor.dto';

@Injectable()
export class VendorsService {
  constructor(
    @InjectRepository(Vendor)
    private vendorRepo: Repository<Vendor>,
  ) {}

  async create(dto: CreateVendorDto) {
    const exists = await this.vendorRepo.findOne({
      where: [{ name: dto.name }, { email: dto.email }],
    });

    if (exists) {
      throw new ConflictException('Vendor with same name or email exists');
    }

    return this.vendorRepo.save(dto);
  }

  findAll() {
    return this.vendorRepo.find();
  }

  async findOne(id: number) {
    const vendor = await this.vendorRepo.findOne({
      where: { id },
      relations: ['purchaseOrders'],
    });

    if (!vendor) throw new NotFoundException('Vendor not found');
    return vendor;
  }
}