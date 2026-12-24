import mongoose from "mongoose";

export type RoleType = "ADMIN" | "STUDENT" | "TEACHER";
export type UserType = {
  _id: string;
  username: string;
  phone: string;
  email?: string;
  password: string;
  image?: string;
  bio?: string;
  education?: string;
  role: RoleType;
  purchasedCourseIDs: string[];
  createdAt: Date;
};

export type avatarType = {
  _id: mongoose.Types.ObjectId;
  username: string;
  image?: string;
};

export type TeachersType = {
  _id: mongoose.Types.ObjectId;
  username: string;
  image?: string;
  education?: string;
  bio?: string;

  teachingCoursesCount: number;
};

export type TeacherType = {
  _id: mongoose.Types.ObjectId;
  username: string;
  email?: string;
  image?: string;
  education?: string;
  bio?: string;
};

export type UserSmThumbProps = {
  image?: string;
  username: string;
  className?: string;
};

export type TicketType = {
  _id: mongoose.Types.ObjectId;
  subject: string;
  category:
    | "GENERAL"
    | "ACCOUNT"
    | "COURSE"
    | "PAYMENT"
    | "TECHNICAL"
    | "OTHER";
  priority: "LOW" | "NORMAL" | "HIGH";
  status: "OPEN" | "CLOSED";
  userID: mongoose.Types.ObjectId;
  message: string;
  updatedAt: Date;
  createdAt: Date;
  messages: {
    message:string;
    senderID: mongoose.Types.ObjectId;
    createdAt:Date;
  }[]
};
