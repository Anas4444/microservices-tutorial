import { Module } from '@nestjs/common';
import { FinservController } from './finserv.controller';

@Module({
  controllers: [FinservController]
})
export class FinservModule {}
