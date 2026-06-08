import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateApiKeyDto {
  @ApiProperty({ description: 'The plaintext API key to be hashed and stored.', example: 'MY_SECRET_API_KEY_123' })
  @IsString()
  @IsNotEmpty()
  key: string;
}
