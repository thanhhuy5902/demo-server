import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';

@Injectable()
export class AuthService {

  async verifyToken(token: string){
    try{
      const decodedToken = await admin.auth().verifyIdToken(token);
      if (!decodedToken) {
        return new HttpException('Invalid token', HttpStatus.UNAUTHORIZED);
      }
      return decodedToken;
    }catch (error){
      throw new HttpException('invalid token', HttpStatus.UNAUTHORIZED);
    }
  }
}
