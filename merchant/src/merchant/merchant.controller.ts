import { Controller, Get } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller('merchant')
export class MerchantController {
    @EventPattern('customer.created')
    handleCustomerRegistered(@Payload() data: any) {
        console.log('📩 Received customer.created event:', data);
    }

    @Get('test')
    test() {
        return { message: 'Merchant service is alive' };
    }
}