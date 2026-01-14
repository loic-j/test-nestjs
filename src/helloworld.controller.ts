import { Controller, Get } from '@nestjs/common';

@Controller('helloworld')
export class HelloWorldController {
  @Get()
  async getHelloWorld(): Promise<string> {
    console.log('request received');
    // dummy process
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('response sent');
    return 'Hello World!';
  }
}
