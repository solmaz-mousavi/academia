import connectToDB from "@/utils/db";
import { requiredValidator } from "@/validators/rules";
import validator from "@/validators/validator";
import { NextRequest } from "next/server";
import ArticleModel from "@/models/article";
import CategoryModel from "@/models/category";
import UserModel from "@/models/user";

export async function GET() {
  try {
    // connect to database -------------------------------------------------
    connectToDB();

    // get all course info -----------------------------------------------
    const courses = await ArticleModel.findOne({});
    return Response.json({ data: courses }, { status: 200 });
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    // connect to database -------------------------------------------------
    connectToDB();

    // get category info ---------------------------------------------------
    const body = await req.json();
    const { title, image, desc, categoryID, authorID } = body;

    // data validation -----------------------------------------------------
    const titleValidationError = validator(title, [requiredValidator()]);
    const categoryIDIsValid = await CategoryModel.findOne({ _id: categoryID });
    const authorIDIsValid = await UserModel.findOne({ _id: authorID });

    if (titleValidationError  || !categoryIDIsValid|| !authorIDIsValid) {
      return Response.json({ message: "Data is not valid." }, { status: 422 });
    }

    // create course on database -----------------------------------------
    await ArticleModel.create({
      title,
      image,
      desc,
      score: 0,
      categoryID,
      authorID,
      commentIDs: [],
      rateIDs: [],
    });

    return Response.json(
      { message: "article created successfully" },
      { status: 201 }
    );
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
