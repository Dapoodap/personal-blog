import { PrismaService } from '../prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post } from '@prisma/client';
import { GcpStorageService } from '../gcp-storage/gcp-storage.service';
export declare class PostsService {
    private prisma;
    private gcpStorageService;
    constructor(prisma: PrismaService, gcpStorageService: GcpStorageService);
    create(createPostDto: CreatePostDto, file: Express.Multer.File): Promise<Post>;
    findAll(): Promise<Post[]>;
    findOne(id: number): Promise<Post | null>;
    update(id: number, updatePostDto: UpdatePostDto, file: Express.Multer.File): Promise<Post>;
    remove(id: number): Promise<Post>;
    private transformPostWithSignedUrl;
}
