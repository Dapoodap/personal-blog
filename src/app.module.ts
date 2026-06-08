import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PostsModule } from './posts.module';
import { GcpStorageModule } from './gcp-storage/gcp-storage.module';
import { AuthModule } from './auth.module';
import { PrismaModule } from './prisma.module';
import { ApiKeyModule } from './api-key/api-key.module'; // Added import

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    PostsModule,
    GcpStorageModule,
    AuthModule,
    ApiKeyModule, // Added ApiKeyModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
