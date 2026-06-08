import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger'; // Added import

export class CreatePostDto {
  @ApiProperty({
    description: 'The title of the post',
    example: 'My First Post',
  }) // Added decorator
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'The content of the post',
    example: 'This is the content of my first post.',
  }) // Added decorator
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({
    description: 'Optional image URL for the post',
    required: false,
    example: 'https://example.com/image.jpg',
  }) // Added decorator
  @IsString()
  @IsOptional()
  imageUrl?: string;
}
