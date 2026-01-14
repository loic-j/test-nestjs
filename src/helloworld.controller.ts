import { Controller, Get } from '@nestjs/common';

@Controller('helloworld')
export class HelloWorldController {
  @Get()
  getHelloWorld(): string {
    return 'Hello World!';
  }
}
