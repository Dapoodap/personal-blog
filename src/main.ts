import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .setTitle('Blog API')
    .setDescription('The Blog API description')
    .setVersion('1.0')
    .addBearerAuth()
    .addApiKey(
      {
        type: 'apiKey', // This specifies it's an API key
        name: 'x-api-key', // The name of the header where the API key is expected
        in: 'header', // Where the API key is located (header, query, or cookie)
      },
      'api-key',
    ) // 'api-key' is a unique name for this security scheme
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // 'api' is the path for Swagger UI

  await app.listen(3000);
}
bootstrap();
