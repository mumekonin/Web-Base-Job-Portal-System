import* as jwt from 'jsonwebtoken';
export class  Utils{
  static  generateJwtToken(jwtData:{userId:number; username:string;role:string}){
    return jwt.sign(jwtData, process.env.JWT_SECRET!, { expiresIn: '15m' });
  }
}