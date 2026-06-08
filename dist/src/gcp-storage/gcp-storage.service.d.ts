import { ConfigService } from '@nestjs/config';
export declare class GcpStorageService {
    private configService;
    private storage;
    private bucketName;
    constructor(configService: ConfigService);
    uploadFile(file: Express.Multer.File): Promise<string>;
    getSignedUrl(objectName: string): Promise<string>;
}
