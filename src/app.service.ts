import { Injectable } from '@nestjs/common';
//injectable parcequ'on veut injecte un service
@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
