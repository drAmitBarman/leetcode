
const validator= require("validator");
const  validate =(data)=>{

    const mandatoryField= ['first',"emailId",'password'];

    const IsAllowed =mandatoryField.every((k)=>Object.keys(data).includes(k));

    if(!IsAllowed)
        throw new Error("some fild missing");

    if(!validator.isEmail(data.emailId))
        throw new Error("Invalide email");
    if(!validator.isStrongPassword(data.password))
        throw new Error("Week password");

}
module.exports=validate;