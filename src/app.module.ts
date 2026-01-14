import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HelloWorldController } from './helloworld.controller';
import { HealthzController } from './healthz.controller';

@Module({
  imports: [],
  controllers: [AppController, HelloWorldController, HealthzController],
  providers: [AppService],
})
export class AppModule {}
