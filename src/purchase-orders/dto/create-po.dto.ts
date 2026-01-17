import { IsEnum, IsNumber, IsString } from 'class-validator';
import { POStatus } from '../../common/enums/po-status.enum';

export class CreatePurchaseOrderDto {
  @IsString()
  poNumber: string;

  @IsNumber()
  vendorId: number;

  @IsString()
  poDate: string;

  @IsString()
  dueDate: string;

  @IsNumber()
  totalAmount: number;

  @IsEnum(POStatus)
  status: POStatus;
}
