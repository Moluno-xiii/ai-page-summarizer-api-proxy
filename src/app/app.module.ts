import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import SummarizeService from 'src/summarize/summarize.service';
import SummarizeController from 'src/summarize/summarize.controller';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [AppController, SummarizeController],
  providers: [AppService, SummarizeService],
})
export class AppModule {}
