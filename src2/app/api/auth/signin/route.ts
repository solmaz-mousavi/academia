// import { password } from './../../../../validators/rules';
import { NextRequest } from "next/server";
import UserModel from "@/models/user";
import connectToDB from "@/utils/db";
import validator from "@/validators/validator";
import {
  passwordValidator,
  phoneValidator,
  requiredValidator,
} from "@/validators/rules";
import { generateToken, verifyPassword } from "@/utils/auth";

export async function POST(req: NextRequest) {
  try {
    // connect to database ---------------------------------------------------
		console.log("jzkcmjdzsgckjsdgc")
    connectToDB();

    // get user info ---------------------------------------------------------
    const body = await req.json();
    const { phone, password } = body;

		console.log("body -> ", body)

    // data validation -------------------------------------------------------
    const phoneValidationError = validator(phone, [
      requiredValidator(),
      phoneValidator(),
    ]);

    const passwordValidationError = validator(password, [
      requiredValidator(),
      passwordValidator(),
    ]);

    if (phoneValidationError || passwordValidationError) {
      return Response.json({ message: "Data is not valid." }, { status: 422 });
    }

    // user not existed before ----------------------------------------------
    const user = await UserModel.findOne({ phone });
    if (!user) {
      return Response.json({ message: "User not found." }, { status: 422 });
    }

    // verify password ------------------------------------------------------
    const verifiedPassword = await verifyPassword(password, user.password);
    if (!verifiedPassword) {
      return Response.json(
        { message: "Phone or password is not correct." },
        { status: 422 }
      );
    }

    // generate token ------------------------------------------------------
    const token = generateToken({ phone: user.phone });

    // save token in cookies -----------------------------------------------
    return Response.json(
      { message: "User logged in successfully" },
      {
        status: 200,
        headers: {
          "Set-Cookie": `token=${token}; path=/; httpOnly=true; maxAge=60*60*24`,
        },
      }
    );

  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}

// export async function GET() {
//   try {
//     // connect to database
//     connectToDB();
// 		console.log("aaaaaa")
		
		
		
//     // generate token
//     const token = generateToken({ phone: "09144005634" });
// 		console.log("bbbbbbb")

//     // save token in cookies
//     return Response.json(
//       { message: "User logged in successfully" },
//       {
//         status: 200,
//         headers: {
//           "Set-Cookie": `token=${token}; path=/; httpOnly=true; maxAge=60*60*24`,
//         },
//       }
//     );

//     //
//   } catch {
//     return Response.json({ message: "Internal server error" }, { status: 500 });
//   }
// }
