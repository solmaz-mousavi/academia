import SmTitle from "@/components/modules/titles/smTitle";
import { TopicType } from "@/types/course/course.type";
import LessonVideo from "./lessonVideo";
import LessonDetails from "./lessonDetails";
import SectionTitle from "@/components/modules/titles/sectionTitle";
import { CommentType } from "@/types/comment.type";
import Comments from "../../comment/comments";
import Rate from "@/components/modules/score/Rate";
import NoData from "@/components/modules/noData/noData";

export default async function Lessons({
  courseID,
  lessonID,
  topics,
  purchased = false,
  comments,
}: {
  courseID: string;
  lessonID?: string;
  topics: TopicType[];
  purchased?: boolean;
  comments: CommentType[];
}) {
  let lesson;
  for (const topic of topics) {
    lesson = topic.lessons.find((item) => item._id?.toString() === lessonID);
    if (lesson) break;
  }

  return (
    <div className="container">
      <SectionTitle
        topTitle="Course details and attachments"
        mainTitle={`Course title: ${lesson ? lesson.title : "Select a Lesson to see the video:"}`}
      />

      <div className="flex flex-col xl:flex-row gap-10">
        <div className="w-full xl:w-3/4">
          {lesson && <LessonVideo lesson={lesson} purchased={purchased} courseID={courseID} />}

          <SmTitle title="Choose a lesson to see the video:" />
          {topics.length > 0 ? (
            <LessonDetails topics={topics} />
          ) : (
            <NoData
              title="There is not any lessons yet."
              className="bg-pureBackground rounded-sm border border-gray/40"
            />
          )}
          <Comments comments={comments} courseID={courseID} />
        </div>
        <div className="w-full xl:w-1/4 bg-pureBackground border border-gray/40 rounded-sm p-4">
          <SmTitle title="Description:" />
          {lesson && <p className="description">{lesson.description}</p>}
          {lesson?.attachment && (
            <a
              href={lesson.attachment}
              className="block w-full mt-5 text-center rounded-sm bg-primary text-background py-2 cursor-pointer hover:text-pureBackground"
              download
            >
              Click To Download Attachments
            </a>
          )}
          <Rate documentID={courseID} documentName="COURSE" />
        </div>
      </div>
    </div>
  );
}
