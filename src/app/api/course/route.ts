import connectToDB from "@/utils/db";
import { NextRequest } from "next/server";
import CourseModel from "@/models/course.model";
import CategoryModel from "@/models/category.model";
import UserModel from "@/models/user.model";
import CommentModel from "@/models/comment.model";
import { createCourseSchema } from "@/schemas/course.schema";
import { validate } from "@/utils/validations";

export async function GET() {
  try {
    // connect to database -------------------------------------------------
    await connectToDB();

    // get all course info -----------------------------------------------
    const [courses, comments] = await Promise.all([
      CourseModel.find({}).lean(),

      CommentModel.find({ documentName: "COURSE", replyTo: null })
        .select("documentID")
        .lean(),
    ]);

    // add comments count to data -----------------------------------------------
    const data = courses.map((course) => ({
      ...course,
      commentsCount: comments.filter(
        (comment) => comment.documentID.toString() === course._id.toString(),
      ).length,
    }));

    return Response.json({ data }, { status: 200 });
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    // get category info ---------------------------------------------------
    const body = await req.json();

    // data validation -----------------------------------------------------
    const result = validate(createCourseSchema, body);
    if (!result.success) {
      return Response.json(
        { message: "Data is not valid.", errors: result.errors },
        { status: 422 },
      );
    }

    const { title, price, desc, image, categoryID, teacherID } = body;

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
      desc,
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
