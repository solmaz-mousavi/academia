// "use server";
// import {
//   passwordValidator,
//   phoneValidator,
//   requiredValidator,
// } from "@/validators/rules";
// import validator from "@/validators/validator";
// import UserModel from "@/models/user";
// import connectToDB from "@/utils/db";
// import { generateToken, hashPassword } from "@/utils/auth";
// import { cookies } from "next/headers";
// import path from "path";
// import { writeFile } from "fs/promises";

// type SubscribeStateType = {
//   message: string;
//   error:
//     | {
//         username?: string;
//         phone?: string;
//         password?: string;
//         confirmPassword?: string;
//         image?: string;
//         form?: string;
//       }
//     | undefined;

//   fields: {
//     username: FormDataEntryValue | null;
//     phone: FormDataEntryValue | null;
//     password: FormDataEntryValue | null;
//     confirmPassword: FormDataEntryValue | null;
//     education: FormDataEntryValue | null;
//     bio: FormDataEntryValue | null;
//     image: FormDataEntryValue | null;
//   };
// };

// export async function signup(
//   state: SubscribeStateType,
//   payload: FormData
// ): Promise<SubscribeStateType> {
//   // get data info ---------------------------------------------------
//   const username = payload.get("username");
//   const phone = payload.get("phone");
//   const password = payload.get("password");
//   const confirmPassword = payload.get("confirmPassword");
//   const education = payload.get("education");
//   const bio = payload.get("bio");
//   const image = payload.get("image");

//   const usernameValue = username?.toString().trim();
//   const phoneValue = phone?.toString().trim();
//   const passwordValue = password?.toString().trim();
//   const confirmPasswordValue = confirmPassword?.toString().trim();
//   const formValues = {
//     username,
//     phone,
//     password,
//     confirmPassword,
//     education,
//     bio,
//     image,
//   };
//   // data validation -------------------------------------------------------
//   if (!usernameValue) {
//     return {
//       message: "error",
//       error: { username: "username is required" },
//       fields: formValues,
//     };
//   }
//   if (!phoneValue) {
//     return {
//       message: "error",
//       error: { phone: "phone is required" },
//       fields: formValues,
//     };
//   }

//   if (!passwordValue) {
//     return {
//       message: "error",
//       error: { password: "password is required" },
//       fields: formValues,
//     };
//   }
//   if (!confirmPasswordValue) {
//     return {
//       message: "error",
//       error: { confirmPassword: "confirm password is required" },
//       fields: formValues,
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
//       fields: formValues,
//     };
//   }
//   if (passwordValidationError) {
//     return {
//       message: "error",
//       error: { password: "password is not valid" },
//       fields: formValues,
//     };
//   }

//   if (password !== confirmPassword) {
//     return {
//       message: "error",
//       error: { confirmPassword: "passwords are not the same." },
//       fields: formValues,
//     };
//   }

//   try {
//     // connect to database ---------------------------------------------------
//     connectToDB();

//     // user existed before ---------------------------------------------------
//     const user = await UserModel.findOne({ phone: phoneValue });
//     if (user) {
//       return {
//         message: "error",
//         error: { form: "the phone number used before." },
//         fields: formValues,
//       };
//     }

//     // save image ------------------------------------------------------------
//     let filename = "";
//     if (image && typeof image === "object" && image.size > 0) {
//       const buffer = Buffer.from(await image.arrayBuffer());
//       filename = crypto.randomUUID() + image.name;
//       const imgPath = path.join(
//         process.cwd(),
//         "public/uploads/user/" + filename
//       );
//       await writeFile(imgPath, buffer);
//     }

//     // hash password ---------------------------------------------------------
//     const hashedPassword = await hashPassword(passwordValue);

//     // create user generate token and save token in cookies --------------------
//     const imageRoute = `${
//       image && typeof image === "object" && image.size > 0
//         ? `/uploads/user/${filename}`
//         : ""
//     }`;

//     await UserModel.create({
//       username,
//       phone,
//       password: hashedPassword,
//       education,
//       bio,
//       image: imageRoute,
//     });

//     const token = generateToken({ phone: phoneValue });
//     (await cookies()).set("token", token, {
//       path: "/",
//       httpOnly: true,
//       maxAge: 60 * 60 * 24,
//     });

//     return {
//       message: "success",
//       error: undefined,
//       fields: {
//         username: "",
//         phone: "",
//         password: "",
//         confirmPassword: "",
//         education: "",
//         bio: "",
//         image: null,
//       },
//     };
//   } catch {
//     return {
//       message: "error",
//       error: { form: "something went wrong. Please try again." },
//       fields: formValues,
//     };
//   }
// }
