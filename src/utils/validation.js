const validator = require('validator');

const validateSignUpData =(req)=>{
    const {firstName, lastName, email, password} = req;
    if(!firstName && !lastName){
        throw new Error('invalid name')
    }else if(firstName.length > 4 && firstName.length < 25){
        throw new Error ("name should be in 4 to 25 letters")
    }else if(validator.isEmail(email)){
        throw new Error("email is invalid");
    }else if(validator.isStrongPassword(password)){
        throw new Error ( "Enter a strong password")
    }
}

module.exports = {validateSignUpData}