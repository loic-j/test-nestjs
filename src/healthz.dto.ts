import { Expose, plainToClassFromExist } from 'class-transformer';

export class GetHealthzResponse {
  constructor(partial: Partial<GetHealthzResponse>) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    plainToClassFromExist(this, partial, { excludeExtraneousValues: true });
  }

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @Expose() readonly status!: string;
}
