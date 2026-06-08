"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const gcp_storage_service_1 = require("../gcp-storage/gcp-storage.service");
let PostsService = class PostsService {
    constructor(prisma, gcpStorageService) {
        this.prisma = prisma;
        this.gcpStorageService = gcpStorageService;
    }
    async create(createPostDto, file) {
        let imageUrl;
        if (file) {
            imageUrl = await this.gcpStorageService.uploadFile(file);
        }
        return this.prisma.post.create({
            data: {
                ...createPostDto,
                imageUrl,
            },
        });
    }
    async findAll() {
        const posts = await this.prisma.post.findMany();
        return Promise.all(posts.map((post) => this.transformPostWithSignedUrl(post)));
    }
    async findOne(id) {
        const post = await this.prisma.post.findUnique({
            where: { id },
        });
        return this.transformPostWithSignedUrl(post);
    }
    async update(id, updatePostDto, file) {
        const data = { ...updatePostDto };
        if (file) {
            data.imageUrl = await this.gcpStorageService.uploadFile(file);
        }
        return this.prisma.post.update({
            where: { id },
            data,
        });
    }
    async remove(id) {
        return this.prisma.post.delete({
            where: { id },
        });
    }
    async transformPostWithSignedUrl(post) {
        if (!post || !post.imageUrl) {
            return post;
        }
        const signedUrl = await this.gcpStorageService.getSignedUrl(post.imageUrl);
        return { ...post, imageUrl: signedUrl };
    }
};
exports.PostsService = PostsService;
exports.PostsService = PostsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        gcp_storage_service_1.GcpStorageService])
], PostsService);
//# sourceMappingURL=posts.service.js.map