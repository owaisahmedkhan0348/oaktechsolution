import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {Admin,LoginAttempt} from '../models/index.js';
const username=process.argv[3]||process.env.SEED_ADMIN_USERNAME||'owais';
const password=process.argv[2]||process.env.SEED_ADMIN_PASSWORD||'';
if(password.length<6){console.error('Usage: npm run admin:reset -- "NewPassword" [username]');process.exit(1);}
await mongoose.connect(process.env.DATABASE_URL);
await Admin.updateOne({username},{$set:{passwordHash:await bcrypt.hash(password,12)}},{upsert:true});
await LoginAttempt.deleteMany({});
console.log(`Password reset for admin "${username}".`);
await mongoose.disconnect();
