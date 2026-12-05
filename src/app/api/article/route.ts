import connectToDB from "@/utils/db";
import { NextRequest } from "next/server";
import ArticleModel from "@/models/article.model";
import CategoryModel from "@/models/category.model";
import UserModel from "@/models/user.model";
import CommentModel from "@/models/comment.model";
import { validate } from "@/utils/validations";
import { createArticleSchema } from "@/schemas/article.schema";

export async function GET() {
  try {
    // connect to database -------------------------------------------------
    await connectToDB();

    // get all articles info -----------------------------------------------
    const [articles, comments] = await Promise.all([
      ArticleModel.find({}).lean(),

      CommentModel.find({ documentName: "ARTICLE", replyTo: null })
        .select("documentID")
        .lean(),
    ]);

    // add comments count to data -----------------------------------------------
    const data = articles.map((article) => ({
      ...article,
      commentsCount: comments.filter(
        (comment) => comment.documentID.toString() === article._id.toString(),
      ).length,
    }));
    // response -----------------------------------------------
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
    const result = validate(createArticleSchema, body);
    if (!result.success) {
      return Response.json(
        { message: "Data is not valid.", errors: result.errors },
        { status: 422 },
      );
    }

    const { title, image, description, categoryID, authorID } = result.data;

    // connect to database -------------------------------------------------
    await connectToDB();

    // valid category and author -----------------------------------------------------
    const [category, author] = await Promise.all([
      CategoryModel.findById(categoryID),
      UserModel.findById(authorID),
    ]);

    if (!category || !author) {
      return Response.json(
        { message: "Category or author not found." },
        { status: 404 },
      );
    }

    // create course -----------------------------------------
    const article = await ArticleModel.create({
      title,
      image,
      description,
      score: 0,
      categoryID,
      authorID,
    });

    // response -----------------------------------------------
    return Response.json(
      { message: "article created successfully", data: article },
      { status: 201 },
    );
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
