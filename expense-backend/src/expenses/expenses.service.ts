import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Expense } from './expense.entity';
import { CreateExpenseDto } from './dto/create-expense.dto';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private readonly repo: Repository<Expense>,
  ) {}

  create(dto: CreateExpenseDto): Promise<Expense> {
    const expense = this.repo.create(dto);
    return this.repo.save(expense);
  }

  findAll(): Promise<Expense[]> {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async remove(id: string): Promise<void> {
    const expense = await this.repo.findOne({ where: { id } });
    if (!expense) throw new NotFoundException(`Expense ${id} not found`);
    await this.repo.remove(expense);
  }
}
