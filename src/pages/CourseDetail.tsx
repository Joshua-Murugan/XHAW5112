import { ArrowLeft, Clock, DollarSign, CheckCircle2, Info } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { courses } from '@/data/courses';
import { formatCurrency } from '@/utils/calculations';
import { useApp } from '@/context/AppContext';
import { toast } from 'sonner';

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toggleCourse, isCourseSelected } = useApp();
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen bg-subtle-gradient py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Course Not Found</h1>
          <Link to="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isSelected = isCourseSelected(course.id);

  const handleToggleSelection = () => {
    toggleCourse(course);
    toast.success(isSelected ? 'Course removed from selection' : 'Course added to selection');
  };

  const handleRequestInfo = () => {
    toast.info('Request sent! We will contact you soon.');
  };

  return (
    <div className="min-h-screen bg-subtle-gradient py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to={course.courseType === 'six-month' ? '/six-month-courses' : '/six-week-courses'}>
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Courses
          </Button>
        </Link>

        <Card className="p-8 md:p-12">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 text-foreground">{course.title}</h1>
              <Badge variant="secondary" className="text-sm">
                {course.courseType === 'six-month' ? '6-Month Programme' : '6-Week Short Course'}
              </Badge>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-accent">{formatCurrency(course.fee)}</div>
              <div className="text-sm text-muted-foreground">Course Fee</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 mb-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>{course.durationWeeks} weeks duration</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              <span>Discounts available for multiple courses</span>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-3 text-foreground">Course Purpose</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{course.purpose}</p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">What You'll Learn</h2>
            <ul className="space-y-3">
              {course.content.map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t pt-8 space-y-4">
            <div className="flex items-center space-x-3 p-4 bg-muted/30 rounded-lg">
              <Checkbox
                id="select-course"
                checked={isSelected}
                onCheckedChange={handleToggleSelection}
                aria-label="Add course to selection"
              />
              <label
                htmlFor="select-course"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                Add this course to my selection
              </label>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={handleRequestInfo} variant="outline" className="flex-1">
                <Info className="mr-2 h-4 w-4" />
                Request More Information
              </Button>
              <Button onClick={() => navigate('/calculate-fees')} className="flex-1">
                Calculate Total Fees
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
