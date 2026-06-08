import { PrismaService } from '../prisma.service';
import { CreateApiKeyDto } from './dto/create-api-key.dto';
export declare class ApiKeyService {
    private prisma;
    constructor(prisma: PrismaService);
    createApiKey(createApiKeyDto: CreateApiKeyDto): Promise<{
        hashedKey: string;
    }>;
}
