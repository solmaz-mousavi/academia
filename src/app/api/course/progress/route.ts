import { NextRequest, NextResponse } from "next/server";
import connectToDB from "@/utils/db";
import CourseModel from "@/models/course/course.model";
import LessonModel from "@/models/course/lesson.model";
import TopicModel from "@/models/course/topic.model";
import CourseProgressModel from "@/models/course/courseProgress.model";
import { validate } from "@/utils/validations";
import { getUserInfo } from "@/services/user/user.service";
import {
  AddCourseProgressInput,
  courseProgressSchema,
} from "@/schemas/course/courseProgress.schema";

export async function POST(req: NextRequest) {
  try {
    // Authentication
    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
    }

    // Parse request body
    const body: AddCourseProgressInput = await req.json();

    // Data validation
    const result = validate(courseProgressSchema, {
      userID: user._id.toString(),
      courseID: body.courseID,
      lessonID: body.lessonID,
    });

    

    if (!result.success) {
      return NextResponse.json(
        {
          message: "Data is not valid.",
          errors: result.errors,
        },
        { status: 422 },
      );
    }

    await connectToDB();

    const { userID, courseID, lessonID } = result.data;

    // Check course access
    const hasAccess = user.purchasedCourseIDs.some(
      (id) => id.toString() === courseID,
    );

    if (!hasAccess) {
      return NextResponse.json(
        { message: "You don't have access to this course" },
        { status: 403 },
      );
    }

    // valid course and lesson
    const [course, lesson] = await Promise.all([
      CourseModel.findById(courseID),
      LessonModel.findById(lessonID),
    ]);

    if (!course || !lesson) {
      return NextResponse.json(
        { message: "Course/lesson not found" },
        { status: 404 },
      );
    }

    // Check lesson belongs to this course
    const topic = await TopicModel.findOne({
      _id: lesson.topicID,
      courseID,
    });

    if (!topic) {
      return NextResponse.json(
        { message: "Invalid lesson for this course" },
        { status: 400 },
      );
    }


    // Ensure CourseProgress document exists
await CourseProgressModel.findOneAndUpdate(
  { userID, courseID },
  {
    $setOnInsert: {
      userID,
      courseID,
      completedLessons: [],
    },
  },
  {
    upsert: true,
    new: true,
    setDefaultsOnInsert: true,
  },
);

// Add lesson if not already completed
const updateResult = await CourseProgressModel.updateOne(
  {
    userID,
    courseID,
    "completedLessons.lessonID": {
      $ne: lesson._id,
    },
  },
  {
    $push: {
      completedLessons: {
        lessonID: lesson._id,
        completedAt: new Date(),
      },
    },
  },
);

// Get updated progress
const progress = await CourseProgressModel.findOne({
  userID,
  courseID,
});

return NextResponse.json(
  {
    message: updateResult.modifiedCount
      ? "Lesson completed successfully."
      : "Lesson was already completed.",
    data: progress,
  },
  { status: 200 },
);

  } catch (error) {
    console.error("Complete lesson error:", error);

    return NextResponse.json(
      { message: "Internal server error." },
      { status: 500 },
    );
  }
}
