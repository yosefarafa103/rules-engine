import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService, } from "@nestjs/config"
import { RulesModule } from './rules/rules.module';
import { MongooseModule } from '@nestjs/mongoose';
import dbConfig from "./config"
import { MongooseConfigService } from './config/MongooseConfigService';

@Module({
  imports: [
    RulesModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [dbConfig]
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useClass: MongooseConfigService
    }),
  ],
  controllers: [AppController,],
  providers: [AppService],
})
export class AppModule {
}
