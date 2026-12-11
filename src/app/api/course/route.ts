import connectToDB from "@/utils/db";
import { NextRequest } from "next/server";
import CourseModel from "@/models/course/course.model";
import CategoryModel from "@/models/course/category.model";
import UserModel from "@/models/user/user.model";
import { CreateCourseInput, createCourseSchema } from "@/schemas/course/course.schema";
import { validate } from "@/utils/validations";

export async function POST(req: NextRequest) {
  try {
    // get category info ---------------------------------------------------
    const body: CreateCourseInput = await req.json();

    // data validation -----------------------------------------------------
    const result = validate(createCourseSchema, body);
    if (!result.success) {
      return Response.json(
        { message: "Data is not valid.", errors: result.errors },
        { status: 422 },
      );
    }

    const { title, price, description, image, categoryID, teacherID } = body;

    // connect to database -------------------------------------------------
    await connectToDB();

    // valid category and teacher -----------------------------------------------------
    const [category, teacher] = await Promise.all([
      CategoryModel.findById(categoryID),
      UserModel.findOne({ _id: teacherID, role: "TEACHER" }),
    ]);

    if (!category || !teacher) {
      return Response.json(
        { message: "Category or teacher not found." },
        { status: 404 },
      );
    }

    // course not existed before -----------------------------------------
    const isCourseExist = await CourseModel.findOne({
      title,
    });
    if (isCourseExist) {
      return Response.json(
        { message: "The course exists before." },
        { status: 422 },
      );
    }

    // create course on database -----------------------------------------
    const course = await CourseModel.create({
      title,
      price,
      discountPercent: 0,
      description,
      image,
      score: 0,
      categoryID,
      teacherID,
      lessonTopicIDs: [],
    });

    return Response.json(
      { message: "course created successfully", data: course },
      { status: 201 },
    );
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
