import { Injectable } from '@nestjs/common';
import { ClientProxy, ClientProxyFactory, Transport } from '@nestjs/microservices';

@Injectable()
export class CustomerService {
    private natsClient: ClientProxy;

    constructor() {
        this.natsClient = ClientProxyFactory.create({
            transport: Transport.NATS,
            options: { servers: [process.env.NATS_URL || 'nats://nats:4222'] },
        });
    }

    async createCustomer(customerData: any) {
        // save to MongoDB (omitted)
        console.log('Registering customer:', customerData);
    
        this.natsClient.emit('customer.created', customerData);
        
        return { message: 'Customer registered and event emitted!' };
    }
}
