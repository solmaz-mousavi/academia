// "use server";
// import {
//   passwordValidator,
//   phoneValidator,
//   requiredValidator,
// } from "@/validators/rules";
// import validator from "@/validators/validator";
// import UserModel from "@/models/user";
// import connectToDB from "@/utils/db";
// import { generateToken, verifyPassword } from "@/utils/auth";
// import { cookies } from "next/headers";

// type SubscribeStateType = {
//   message: string;
//   error: { phone?: string; password?: string; form?: string } | undefined;
//   fields: {
//     phone: FormDataEntryValue | null;
//     password: FormDataEntryValue | null;
//   };
// };

// export const signin = async (state: SubscribeStateType, payload: FormData) => {
//   // get data info ---------------------------------------------------
//   const phone = payload.get("phone");
//   const password = payload.get("password");

//   const phoneValue = phone?.toString().trim();
//   const passwordValue = password?.toString().trim();

//   // data validation -------------------------------------------------------
//   if (!phoneValue) {
//     return {
//       message: "error",
//       error: { phone: "phone is required" },
//       fields: { phone, password },
//     };
//   }

//   if (!passwordValue) {
//     return {
//       message: "error",
//       error: { password: "password is required" },
//       fields: { phone, password },
//     };
//   }

//   // data validation -------------------------------------------------------
//   const phoneValidationError = validator(phoneValue, [
//     requiredValidator(),
//     phoneValidator(),
//   ]);

//   const passwordValidationError = validator(passwordValue, [
//     requiredValidator(),
//     passwordValidator(),
//   ]);

//   if (phoneValidationError) {
//     return {
//       message: "error",
//       error: { phone: "phone is not valid" },
//       fields: { phone, password },
//     };
//   }
//   if (passwordValidationError) {
//     return {
//       message: "error",
//       error: { password: "password is not valid" },
//       fields: { phone, password },
//     };
//   }

//   try {
//     // connect to database ---------------------------------------------------
//     connectToDB();

//     // verify user and password ----------------------------------------------
//     const user = await UserModel.findOne({ phone: phoneValue });
//     if (!user) {
//       return {
//         message: "error",
//         error: { form: "user or password not found." },
//         fields: { phone, password },
//       };
//     }

//     const verifiedPassword = await verifyPassword(
//       passwordValue,
//       user.password
//     );
//     if (!verifiedPassword) {
//       return {
//         message: "error",
//         error: { form: "user or password not found." },
//         fields: { phone, password },
//       };
//     }

//     // generate token and save token in cookies ------------------------------
//     const token = generateToken({ phone: phoneValue });
//     (await cookies()).set("token", token, {
//       path: "/",
//       httpOnly: true,
//       maxAge: 60 * 60 * 24,
//     });
		
//     return {
//       message: "success",
//       error: undefined,
//       fields: { phone:"", password:"" },
//     };
//   } catch {
//     return {
//       message: "error",
//       error: { form: "something went wrong. Please try again." },
//       fields: { phone, password },
//     };
//   }
// };
