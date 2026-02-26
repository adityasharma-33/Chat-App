const validator = require('validator');
const LoginValidation = (data)=>{
const mandatoryFeild = ['id','password'];
let isAllowed = mandatoryFeild.every((k)=> k  in (data));
if(!isAllowed){
    throw new Error('feild in missing');
}
if(!validator.isEmail(data.id) && !validator.isMobilePhone(data.id,"en-IN")){
    throw new Error('Invalid credentials')
}
if(!data.password){
    throw new Error('Invalid credentials')
}

}
module.exports = LoginValidation;


