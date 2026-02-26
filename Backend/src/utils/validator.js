const validator = require('validator');
const validate = (data)=>{
const mandatoryFeild = ['userName','emailId','password','phone_no'];
let isAllowed = mandatoryFeild.every((k)=> Object.keys(data).includes(k));
if(!isAllowed){
    throw new Error("feild is missing");
}
if(!validator.isEmail(data.emailId)){
throw new Error("Invalid email")
}
if(!validator.isStrongPassword(data.password)){
    throw new Error('Weak Password')
}
if(!validator.isMobilePhone(data.phone_no,"en-IN")){
    throw new Error('Invalid Phone_no');
}

}
module.exports = validate;