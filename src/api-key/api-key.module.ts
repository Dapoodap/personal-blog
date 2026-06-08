import { Module } from '@nestjs/common';
import { ApiKeyService } from './api-key.service';
import { ApiKeyController } from './api-key.controller';
import { PrismaService } from '../prisma.service'; // Assuming PrismaService is in a higher level

@Module({
  controllers: [ApiKeyController],
  providers: [ApiKeyService, PrismaService],
  exports: [ApiKeyService], // Export if other modules need to use ApiKeyService
})
export class ApiKeyModule {}
