const validator = require("validator");

const validateUser = (data) => {
  const mandatoryFields = ["name", "email", "password"];
  const isAllowed = mandatoryFields.every(
    (field) => Object.keys(data).includes(field)
  );
  if (!isAllowed) {
    throw new Error("Required fields are missing");
  }
  if (!validator.isLength(data.name, { min: 2 })) {
    throw new Error("Name must be at least 2 characters long");
  }
  if (!validator.isEmail(data.email)) {
    throw new Error("Invalid email format");
  }
  if (!validator.isStrongPassword(data.password)) {
    throw new Error(
      "Password must contain uppercase, lowercase, number and special character"
    );
  }
  if (
    data.role &&
    !["student", "instructor", "admin"].includes(data.role)
  ) {
    throw new Error("Invalid user role");
  }
  if (data.profile?.phone && !validator.isMobilePhone(data.profile.phone)) {
    throw new Error("Invalid phone number");
  }

};

module.exports = validateUser;
