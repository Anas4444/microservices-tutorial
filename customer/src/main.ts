// comments
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix(process.env.API_PREFIX || 'api');

  // optional: connect to NATS to publish/subscribe
  app.connectMicroservice({
    transport: Transport.NATS,
    options: {
      servers: [process.env.NATS_URL || 'nats://nats:4222'],
    },
  });

  await app.startAllMicroservices();

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Customer service running on ${await app.getUrl()}`);
}
bootstrap();
