import { Test, TestingModule } from '@nestjs/testing';
import { FinservController } from './finserv.controller';

describe('FinservController', () => {
  let controller: FinservController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FinservController],
    }).compile();

    controller = module.get<FinservController>(FinservController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
