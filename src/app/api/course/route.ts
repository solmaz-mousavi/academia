import connectToDB from "@/utils/db";
import { requiredValidator } from "@/validators/rules";
import validator from "@/validators/validator";
import { NextRequest } from "next/server";
import CourseModel from "@/models/course";
import CategoryModel from "@/models/category";
import UserModel from "@/models/user";

export async function GET() {
  try {
    // connect to database -------------------------------------------------
    connectToDB();

    // get all course info -----------------------------------------------
    const courses = await CourseModel.findOne({});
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
    const { title, price, desc, image, categoryID, teacherID } = body;

    // data validation -----------------------------------------------------
    const titleValidationError = validator(title, [requiredValidator()]);
    const categoryIDIsValid = await CategoryModel.findOne({ _id: categoryID });
    const teacherIDIsValid = await UserModel.findOne({
      _id: teacherID,
      role: "TEACHER",
    });

    if (
      titleValidationError ||
      !categoryIDIsValid ||
      !teacherIDIsValid
    ) {
      return Response.json({ message: "Data is not valid." }, { status: 422 });
    }

    // course not existed before -----------------------------------------
    const isCourseExist = await CourseModel.findOne({
      title,
    });
    if (isCourseExist) {
      return Response.json(
        { message: "The course exists before." },
        { status: 422 }
      );
    }

    // create course on database -----------------------------------------
    await CourseModel.create({
      title,
      price,
      discountPercent: 0,
      desc,
      image,
      score: 0,
      categoryID,
      teacherID,
      lessonTopicIDs: [],
      commentIDs: [],
      rateIDs: [],
    });

    return Response.json(
      { message: "course created successfully" },
      { status: 201 }
    );
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
