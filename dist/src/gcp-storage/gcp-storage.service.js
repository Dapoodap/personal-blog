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
exports.GcpStorageService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const storage_1 = require("@google-cloud/storage");
const uuid_1 = require("uuid");
let GcpStorageService = class GcpStorageService {
    constructor(configService) {
        this.configService = configService;
        this.storage = new storage_1.Storage({
            projectId: this.configService.get('GCS_PROJECT_ID'),
            credentials: {
                client_email: this.configService.get('GCS_CLIENT_EMAIL'),
                private_key: this.configService
                    .get('GCS_PRIVATE_KEY')
                    .replace(/\\n/g, '\n'),
            },
        });
        this.bucketName = this.configService.get('GCS_BUCKET_NAME');
    }
    async uploadFile(file) {
        const bucket = this.storage.bucket(this.bucketName);
        const blob = bucket.file(`${(0, uuid_1.v4)()}-${file.originalname}`);
        const blobStream = blob.createWriteStream({
            resumable: false,
        });
        return new Promise((resolve, reject) => {
            blobStream.on('error', (err) => {
                reject(err);
            });
            blobStream.on('finish', () => {
                const publicUrl = `https://storage.googleapis.com/${this.bucketName}/${blob.name}`;
                resolve(blob.name);
            });
            blobStream.end(file.buffer);
        });
    }
    async getSignedUrl(objectName) {
        const bucket = this.storage.bucket(this.bucketName);
        const file = bucket.file(objectName);
        const [url] = await file.getSignedUrl({
            action: 'read',
            expires: Date.now() + 15 * 60 * 1000,
        });
        return url;
    }
};
exports.GcpStorageService = GcpStorageService;
exports.GcpStorageService = GcpStorageService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], GcpStorageService);
//# sourceMappingURL=gcp-storage.service.js.map