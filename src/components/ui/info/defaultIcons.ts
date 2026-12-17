import { CiClock1 } from "react-icons/ci";
import { FaCalendarAlt, FaComment, FaUser } from "react-icons/fa";
import { IconType } from "react-icons/lib";
import {
  LuBookOpen,
  LuFileText,
  LuGraduationCap,
  LuMail,
  LuPhone,
  LuThumbsDown,
  LuThumbsUp,
} from "react-icons/lu";

export const defaultIcons: Record<string, IconType> = {
  user: FaUser,
  comment: FaComment,
  like: LuThumbsUp,
  dislike: LuThumbsDown,
  date: FaCalendarAlt,
  duration: CiClock1,
  email: LuMail,
  phone: LuPhone,
  education: LuGraduationCap,
  bio: LuFileText,
  course: LuBookOpen,
};
