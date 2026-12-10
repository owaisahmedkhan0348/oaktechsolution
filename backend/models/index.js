import mongoose from 'mongoose';
const { Schema, model } = mongoose;
const opts = { timestamps: false, versionKey: false };
const adminSchema = new Schema({username:{type:String,unique:true,required:true},passwordHash:{type:String,required:true},createdAt:Date},opts);
const categorySchema = new Schema({name:{type:String,unique:true,required:true}},opts);
const serviceCategorySchema = new Schema({name:{type:String,unique:true,required:true}},opts);
const softwareSchema = new Schema({
 categoryId:{type:Schema.Types.ObjectId,ref:'Category',default:null},name:{type:String,required:true},slug:{type:String,index:true},
 shortDescription:String,introduction:String,installationGuide:String,downloadUrl:String,youtubeUrl:String,logo:String,isPublished:{type:Boolean,default:true},createdAt:Date
},opts);
const serviceSchema = new Schema({categoryId:{type:Schema.Types.ObjectId,ref:'ServiceCategory',default:null},title:{type:String,required:true},description:String,isPublished:{type:Boolean,default:true}},opts);
const enquirySchema = new Schema({name:String,email:String,phone:String,serviceRequired:String,message:String,status:{type:String,default:'pending'},createdAt:{type:Date,default:Date.now}},opts);
const settingSchema = new Schema({
  _id: { type: String },
  value: String
}, {
  timestamps: false,
  versionKey: false
});
const loginAttemptSchema = new Schema({ipAddress:String,attemptedAt:{type:Date,default:Date.now}},opts);
export const Admin=model('Admin',adminSchema);
export const Category=model('Category',categorySchema);
export const ServiceCategory=model('ServiceCategory',serviceCategorySchema);
export const Software=model('Software',softwareSchema);
export const Service=model('Service',serviceSchema);
export const Enquiry=model('Enquiry',enquirySchema);
export const Setting=model('Setting',settingSchema,'website_settings');
export const LoginAttempt=model('LoginAttempt',loginAttemptSchema);
