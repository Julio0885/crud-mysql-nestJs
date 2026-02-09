import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsModule } from './cats/cats.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BreedsModule } from './breeds/breeds.module';

@Module({
  imports: [
    CatsModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3307', 10),
      username: process.env.DB_USERNAME || 'user_crud',
      password: process.env.DB_PASSWORD || 'crud123',
      database: process.env.DB_DATABASE || 'db_crud',
      autoLoadEntities: true,
      logging: true,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // DEV sólo; en producción usar migraciones
    }),
    BreedsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
