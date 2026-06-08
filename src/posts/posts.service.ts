import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post, Prisma } from '@prisma/client';
import { GcpStorageService } from '../gcp-storage/gcp-storage.service';

@Injectable()
export class PostsService {
  constructor(
    private prisma: PrismaService,
    private gcpStorageService: GcpStorageService,
  ) {}

  async create(
    createPostDto: CreatePostDto,
    file: Express.Multer.File,
  ): Promise<Post> {
    let imageUrl: string | undefined;
    if (file) {
      // Only upload if a file is actually provided
      imageUrl = await this.gcpStorageService.uploadFile(file);
    }
    return this.prisma.post.create({
      data: {
        ...createPostDto,
        imageUrl, // imageUrl will be undefined if no file, which is fine for optional field
      },
    });
  }

  async findAll(): Promise<Post[]> {
    const posts = await this.prisma.post.findMany();
    return Promise.all(
      posts.map((post) => this.transformPostWithSignedUrl(post)),
    );
  }

  async findOne(id: number): Promise<Post | null> {
    const post = await this.prisma.post.findUnique({
      where: { id },
    });
    return this.transformPostWithSignedUrl(post);
  }

  async update(
    id: number,
    updatePostDto: UpdatePostDto,
    file: Express.Multer.File,
  ): Promise<Post> {
    const data: Prisma.PostUpdateInput = { ...updatePostDto };
    if (file) {
      data.imageUrl = await this.gcpStorageService.uploadFile(file);
    }

    return this.prisma.post.update({
      where: { id },
      data,
    });
  }

  async remove(id: number): Promise<Post> {
    return this.prisma.post.delete({
      where: { id },
    });
  }

  private async transformPostWithSignedUrl(
    post: Post | null,
  ): Promise<Post | null> {
    if (!post || !post.imageUrl) {
      return post;
    }
    const signedUrl = await this.gcpStorageService.getSignedUrl(post.imageUrl);
    return { ...post, imageUrl: signedUrl };
  }
}
