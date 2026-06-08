import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';
import { CreateApiKeyDto } from './dto/create-api-key.dto';

@Injectable()
export class ApiKeyService {
  constructor(private prisma: PrismaService) {}

  async createApiKey(createApiKeyDto: CreateApiKeyDto): Promise<{ hashedKey: string }> {
    const saltRounds = 10;
    const hashedKey = await bcrypt.hash(createApiKeyDto.key, saltRounds);

    // Store only the hashed key in the database
    const createdApiKey = await this.prisma.apiKey.create({
      data: {
        key: hashedKey,
      },
    });

    return { hashedKey: createdApiKey.key };
  }

  // You might want other methods here for managing API keys (e.g., listing, deleting)
  // For now, we focus on creation with hashing.
}
