import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Expense {
  @ApiProperty({ example: 'a1b2c3d4-...' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Lunch at Darshini' })
  @Column()
  label: string;

  @ApiProperty({ example: 120.5 })
  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  @ApiProperty({ enum: ['Food', 'Travel', 'Recharge', 'Other'] })
  @Column()
  category: string;

  @ApiProperty()
  @CreateDateColumn()
  createdAt: Date;
}
