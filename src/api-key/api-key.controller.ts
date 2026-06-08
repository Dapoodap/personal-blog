import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiKeyService } from './api-key.service';
import { CreateApiKeyDto } from './dto/create-api-key.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';

@ApiTags('Api Keys')
@Controller('api-keys')
export class ApiKeyController {
  constructor(private readonly apiKeyService: ApiKeyService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new API key' })
  @ApiBody({ type: CreateApiKeyDto })
  @ApiResponse({
    status: 201,
    description: 'The API key has been successfully created (hashed).',
    schema: {
      properties: {
        hashedKey: { type: 'string', example: '$2b$10$abcdefghijklmnopqrstuvwxyz...' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  async create(@Body() createApiKeyDto: CreateApiKeyDto) {
    return this.apiKeyService.createApiKey(createApiKeyDto);
  }
}
