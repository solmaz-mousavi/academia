import connectToDB from "@/utils/db";
import { NextRequest } from "next/server";
import CourseModel from "@/models/course/course.model";
import TopicModel from "@/models/course/topic.model";
import LessonModel from "@/models/course/lesson.model";
import { createCourseSchema } from "@/schemas/course/course.schema";
import { validate } from "@/utils/validations";
import { CreateLessonInput } from "@/schemas/course/lesson.schema";

export async function POST(req: NextRequest) {
  try {
    // get category info ---------------------------------------------------
    const body: CreateLessonInput = await req.json();

    // data validation -----------------------------------------------------
    const result = validate(createCourseSchema, body);
    if (!result.success) {
      return Response.json(
        { message: "Data is not valid.", errors: result.errors },
        { status: 422 },
      );
    }

    const { title, order, description, video, topicID, attachment } = body;

    // connect to database -------------------------------------------------
    await connectToDB();

    // valid topic -----------------------------------------------------
    const [topic] = await TopicModel.findById(topicID);

    if (!topic) {
      return Response.json(
        { message: "Topic not found." },
        { status: 404 },
      );
    }

    // lesson not existed before -----------------------------------------
    const isLessonExist = await LessonModel.findOne({
      title,
    });
    if (isLessonExist) {
      return Response.json(
        { message: "The lesson exists before." },
        { status: 422 },
      );
    }

    // create course on database -----------------------------------------
    const lesson = await CourseModel.create({
      title, order, description, video, topicID, attachment,
duration,
    });

    return Response.json(
      { message: "course created successfully", data: lesson },
      { status: 201 },
    );
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
