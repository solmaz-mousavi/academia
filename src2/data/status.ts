export const statusData = ({
  users,
  courses,
  students,
  articles,
}: {
  users: number;
  courses: number;
  students: number;
  articles: number;
}) => [
  {
    id: "01",
    title: "Professionals",
    number: users,
    image: "/images/status/businessman.png",
  },
  {
    id: "02",
    title: "Courses",
    number: courses,
    image: "/images/status/learning.png",
  },
  {
    id: "03",
    title: "Students",
    number: students,
    image: "/images/status/graduated.png",
  },
  {
    id: "04",
    title: "articles",
    number: articles,
    image: "/images/status/newspaper.png",
  },
];
