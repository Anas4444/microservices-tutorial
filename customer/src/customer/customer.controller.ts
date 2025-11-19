import { Body, Controller, Post, Get } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer.dto';

@Controller('customer')
export class CustomerController {
    constructor(private readonly customerService: CustomerService) {}

    @Post('create')
    async register(@Body() dto: CreateCustomerDto) {
        return this.customerService.createCustomer(dto);
    }

    @Get('test')
    test() {
        return { message: 'Customer service is alive' };
    }
}
