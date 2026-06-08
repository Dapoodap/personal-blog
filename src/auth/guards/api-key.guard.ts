import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];

    if (!apiKey) {
      throw new UnauthorizedException('API key is missing');
    }

    const apiKeys = await this.prisma.apiKey.findMany();
    for (const storedApiKey of apiKeys) {
      const isValid = await bcrypt.compare(apiKey, storedApiKey.key);
      if (isValid) {
        return true;
      }
    }

    throw new UnauthorizedException('Invalid API key');
  }
}
