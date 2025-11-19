import { Injectable } from '@nestjs/common';
import { ClientProxy, ClientProxyFactory, Transport } from '@nestjs/microservices';

@Injectable()
export class MerchantService {
    private natsClient: ClientProxy;

    constructor() {
        this.natsClient = ClientProxyFactory.create({
            transport: Transport.NATS,
            options: { servers: [process.env.NATS_URL || 'nats://nats:4222'] },
        });
    }

    async createMerchant(merchantData: any) {
        // save to MongoDB (omitted)
        await this.natsClient.emit('merchant.created', merchantData);
    }
}
