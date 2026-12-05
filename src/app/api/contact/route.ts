import connectToDB from "@/utils/db";
import { NextRequest } from "next/server";
import ContactModel from "@/models/contact.model";
import { validate } from "@/utils/validations";
import { contactSchema } from "@/schemas/contact.schema";

export async function GET() {
  try {
    // connect to database -------------------------------------------------
    await connectToDB();

    // get all contacts info -----------------------------------------------
    const contacts = await ContactModel.find({}).lean();
    return Response.json({ data: contacts }, { status: 200 });
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // data validation -----------------------------------------------------
    const result = validate(contactSchema, body);
    if (!result.success) {
      return Response.json(
        { message: "Data is not valid.", errors: result.errors },
        { status: 422 },
      );
    }

    // connect to database -------------------------------------------------
    await connectToDB();

    // create contact -----------------------------------------
    const contact = await ContactModel.create(result.data);

    return Response.json(
      { message: "Contact created successfully", data: contact },
      { status: 201 },
    );
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
