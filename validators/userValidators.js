import * as z from "zod";
/*

z.preprocess(
    preprocessing_function,
    validation_schema
)

z.preprocess(
    (value) => ...,
    z.email(...)
)

typeof value == "string"
  ? value.trim().toLowerCase()
  : ""

is basically:

if (typeof value == "string") {
    return value.trim().toLowerCase();
} else {
    return "";
}

*/

// THIS IS A ZOD SCHEMA  

export const signupSchema = z.object({
  name: z.string().trim().min(2).max(30),
  age: z
    .number()
    .min(10, "min length of name should be 2")
    .max(100, "max length of name should be 30")
    .optional(),
  email: z.preprocess(
    (value) => (typeof value == "string" ? value.trim().toLowerCase() : ""),
    z.email("Email must be vaid !!"),
  ),
  password: z
    .string()
    .min(8)
    .max(30)
    .regex(/[A-Z]/, "Your password should have atleast 1 Captial Word")
    .regex(/[a-z]/, "Your Password Should have atleast 1 small word")
    .regex(/[0-9]/, "Your password Should have atleast 1 Number")
    .regex(
      /^(?=.*[!@#$%^&*])/,
      "Your password should have atleast one special character",
    ),
});

export const loginSchema = z.object({
  email: z.preprocess(
    (value) => (typeof value == "string" ? value.trim().toLowerCase() : ""),
    z.email("Email must be Valid !!"),
  ),
  password: z
    .string()
    .min(8)
    .max(30)
    .regex(/[A-Z]/, "Your password should have atleast 1 Captial Word")
    .regex(/[a-z]/, "Your Password Should have atleast 1 small word")
    .regex(/[0-9]/, "Your password Should have atleast 1 Number")
    .regex(
      /^(?=.*[!@#$%^&*])/,
      "Your password should have atleast one special character",
    ),
});
