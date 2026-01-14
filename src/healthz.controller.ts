import { Controller, Get, HttpStatus, Res } from '@nestjs/common';
import { Response } from 'express';
import { GetHealthzResponse } from './healthz.dto';

@Controller('health')
export class HealthzController {
  @Get()
  checkHealth(@Res() res: Response) {
    const ok = () => {
      res.status(HttpStatus.OK).send(new GetHealthzResponse({ status: 'ok' }));
    };
    // const unavailable = () => {
    //   res
    //     .status(HttpStatus.SERVICE_UNAVAILABLE)
    //     .send(new GetHealthzResponse({ status: 'service unavailable' }));
    // };
    return ok();
  }
}
