import jwt from 'jsonwebtoken';
export const COOKIE='oaktech_token';
export function signToken(admin){return jwt.sign({sub:String(admin._id),username:admin.username,role:'admin'},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'7d'});}
export function auth(req,res,next){
 const token=(req.headers.authorization||'').startsWith('Bearer ')?req.headers.authorization.slice(7):req.cookies?.[COOKIE];
 if(!token)return res.status(401).json({error:'Please sign in.'});
 try{const p=jwt.verify(token,process.env.JWT_SECRET);if(p.role!=='admin')throw Error();req.admin={id:p.sub,username:p.username};next();}
 catch{return res.status(401).json({error:'Session expired. Please sign in again.'});}
}
export const cookieOptions=()=>({httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:process.env.NODE_ENV==='production'?'none':'lax',maxAge:7*86400000,path:'/'});
