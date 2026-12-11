import connectToDB from "@/utils/db";
import { NextRequest } from "next/server";
import CategoryModel from "@/models/course/category.model";
import { CreateCategoryInput, createCategorySchema } from "@/schemas/course/category.schema";
import { validate } from "@/utils/validations";

export async function POST(req: NextRequest) {
  try {
    const body: CreateCategoryInput = await req.json();

    // data validation -----------------------------------------------------
    const result = validate(createCategorySchema, body);
    if (!result.success) {
      return Response.json(
        { message: "Data is not valid.", errors: result.errors },
        { status: 422 },
      );
    }

    const { title, image } = result.data;

    // connect to database -------------------------------------------------
    await connectToDB();

    // category not existed before -----------------------------------------
    const isCategoryExist = await CategoryModel.findOne({
      title,
    });
    if (isCategoryExist) {
      return Response.json(
        { message: "The category exists before." },
        { status: 422 },
      );
    }

    // create category -----------------------------------------
    const category = await CategoryModel.create({
      title,
      image,
      courseIDs: [],
    });

    return Response.json(
      { message: "Category created successfully", data: category },
      { status: 201 },
    );
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
