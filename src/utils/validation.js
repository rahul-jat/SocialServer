import validator from "validator";

function validdate(params) {
  if (!validator.isEmail(params.email)) {
    throw new Error("Enter a valid email. [custome validation]");
  }
  if (!params.password || !validator.isStrongPassword(params.password)) {
    throw new Error("Need to have a valid password. [custome validation]");
  }
}

export { validdate };
