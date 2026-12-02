import connectToDB from "@/utils/db";
import { requiredValidator } from "@/validators/rules";
import validator from "@/validators/validator";
import { NextRequest } from "next/server";
import CategoryModel from "@/models/category";

export async function GET() {
  try {
    // connect to database -------------------------------------------------
    connectToDB();

    // get all category info -----------------------------------------------
    const categories = await CategoryModel.findOne({});
    return Response.json({ data: categories }, { status: 200 });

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
    const { title, image } = body;

    // data validation -----------------------------------------------------
    const titleValidationError = validator(title, [requiredValidator()]);

    if (titleValidationError) {
      return Response.json({ message: "Data is not valid." }, { status: 422 });
    }

    // category not existed before -----------------------------------------
    const isCategoryExist = await CategoryModel.findOne({
      title,
    });
    if (isCategoryExist) {
      return Response.json(
        { message: "The category exists before." },
        { status: 422 }
      );
    }

    // create category on database -----------------------------------------
    await CategoryModel.create({
      title,
			image,
      courseIDs: [],
    });

    return Response.json(
      { message: "Category created successfully" },
      { status: 201 }
    );
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
