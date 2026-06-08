import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  ParseIntPipe,
  UseInterceptors,
  UploadedFile,
  UseGuards,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import {
  ApiTags,
  ApiOperation,
  ApiBody,
  ApiResponse,
  ApiConsumes,
  ApiSecurity, // Added ApiSecurity
} from '@nestjs/swagger';

@ApiTags('Posts') // Added ApiTags decorator
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  @UseGuards(ApiKeyGuard)
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Create a new post' })
  @ApiSecurity('api-key') // Added ApiSecurity decorator
  @ApiConsumes('multipart/form-data') // Explicitly add ApiConsumes
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: 'My New Post' },
        content: {
          type: 'string',
          example: 'This is the content of my new post.',
        },
        imageUrl: {
          type: 'string',
          example: 'https://example.com/image.jpg',
          description:
            'Optional image URL for the post (alternative to file upload).',
        }, // Added imageUrl as optional field if no file upload
        file: { type: 'string', format: 'binary' }, // File upload field
      },
      // Assuming title and content are always required from CreatePostDto
      required: ['title', 'content'],
    },
  })
  @ApiResponse({
    status: 201,
    description: 'The post has been successfully created.',
  })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  create(
    @Body() createPostDto: CreatePostDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.postsService.create(createPostDto, file);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all posts' })
  @ApiResponse({ status: 200, description: 'Return all posts.' })
  findAll() {
    return this.postsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a single post by ID' })
  @ApiResponse({ status: 200, description: 'Return a single post.' })
  @ApiResponse({ status: 404, description: 'Post not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.findOne(id);
  }

  @Put(':id')
  @UseGuards(ApiKeyGuard)
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Update an existing post by ID' })
  @ApiSecurity('api-key') // Added ApiSecurity decorator
  @ApiConsumes('multipart/form-data') // Explicitly add ApiConsumes
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: 'Updated Post Title' },
        content: { type: 'string', example: 'Updated post content.' },
        imageUrl: {
          type: 'string',
          example: 'https://example.com/new_image.jpg',
          description:
            'Optional image URL for the post (alternative to file upload).',
        }, // Added imageUrl as optional field if no file upload
        file: { type: 'string', format: 'binary' }, // Optional file upload field
      },
      // Note: 'title' and 'content' are not explicitly required here because UpdatePostDto is PartialType(CreatePostDto)
    },
  })
  @ApiResponse({
    status: 200,
    description: 'The post has been successfully updated.',
  })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @ApiResponse({ status: 404, description: 'Post not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePostDto: UpdatePostDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.postsService.update(id, updatePostDto, file);
  }

  @Delete(':id')
  @UseGuards(ApiKeyGuard)
  @ApiOperation({ summary: 'Delete a post by ID' })
  @ApiSecurity('api-key') // Added ApiSecurity decorator
  @ApiResponse({
    status: 200,
    description: 'The post has been successfully deleted.',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  @ApiResponse({ status: 404, description: 'Post not found.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.remove(id);
  }
}
