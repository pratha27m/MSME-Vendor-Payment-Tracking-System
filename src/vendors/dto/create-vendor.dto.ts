import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsInt } from 'class-validator';
import { VendorStatus } from '../../common/enums/vendor-status.enum';

export class CreateVendorDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  contactPerson?: string;

  @IsOptional()
  phone?: string;

  @IsInt()
  paymentTerms: number;

  @IsEnum(VendorStatus)
  status: VendorStatus;
}
