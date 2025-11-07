import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import CourseCard from '@/components/CourseCard';
import { sixMonthCourses } from '@/data/courses';

export default function SixMonthCourses() {
  return (
    <div className="min-h-screen bg-subtle-gradient py-12">
      <div className="container mx-auto px-4">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Six-Month Courses</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Our comprehensive six-month programmes provide in-depth training and certification. Each course costs{' '}
            <span className="font-semibold text-accent">R1,500</span> and runs for 24 weeks.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {sixMonthCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/calculate-fees">
            <Button size="lg">Calculate Your Total Fees</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
