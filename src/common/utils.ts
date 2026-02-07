import* as jwt from 'jsonwebtoken';
export class  Utils{
  static  generateJwtToken(jwtData){
    return jwt.sign(jwtData, process.env.JWT_SECRET!, { expiresIn: '15m' });
  }
}
//:{userId:number; username:string;role:string}