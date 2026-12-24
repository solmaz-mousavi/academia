import { InvalidData } from '@/components/ui/no-data';
import {  getCourseNotes } from '@/services/course/course.service';
import { isValidObjectId } from 'mongoose';

export default async function NotesPage({
  params,

}: {
  params: Promise<{ courseID: string }>;

}) {



  const { courseID } = await params;
  if (!courseID || !isValidObjectId(courseID)) {
    return <InvalidData />;
  }

  const course = await getCourseNotes(courseID);
  if (!course) {
    return <InvalidData />;
  }

  
  return (
    <div className="relative">
      
            <div className="h-80 overflow-y-auto px-5">
<p className='text-justify description text-base'>{course.description}</p>
            </div>
      

            
    </div>
  );
}