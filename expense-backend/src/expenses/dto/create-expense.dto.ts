import { IsIn, IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateExpenseDto {
  @ApiProperty({ example: 'Lunch at Darshini' })
  @IsString()
  @IsNotEmpty()
  label: string;

  @ApiProperty({ example: 120.5 })
  @IsNumber()
  @IsPositive()
  amount: number;

  @ApiProperty({ enum: ['Food', 'Travel', 'Recharge', 'Other'] })
  @IsIn(['Food', 'Travel', 'Recharge', 'Other'])
  category: string;
}
