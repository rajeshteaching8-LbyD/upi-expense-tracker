import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { Expense } from './expense.entity';

@ApiTags('expenses')
@Controller('expenses')
export class ExpensesController {
  constructor(private readonly service: ExpensesService) {}

  @Post()
  @ApiCreatedResponse({ type: Expense, description: 'Expense created' })
  create(@Body() dto: CreateExpenseDto): Promise<Expense> {
    return this.service.create(dto);
  }

  @Get()
  @ApiOkResponse({ type: [Expense], description: 'All expenses, latest first' })
  findAll(): Promise<Expense[]> {
    return this.service.findAll();
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse({ description: 'Expense deleted' })
  @ApiNotFoundResponse({ description: 'Expense not found' })
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
