import { Module } from '@nestjs/common';
import { ApiKeyGuard } from './auth/guards/api-key.guard';

@Module({
  providers: [ApiKeyGuard],
  exports: [ApiKeyGuard],
})
export class AuthModule {}
