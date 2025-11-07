import { Course } from '@/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, DollarSign, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '@/utils/calculations';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-2xl font-bold text-foreground">{course.title}</h3>
          <Badge variant="secondary" className="ml-2">
            {course.courseType === 'six-month' ? '6 Months' : '6 Weeks'}
          </Badge>
        </div>

        <p className="text-muted-foreground mb-4">{course.purpose}</p>

        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{course.durationWeeks} weeks</span>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="h-4 w-4" />
            <span className="font-semibold text-accent">{formatCurrency(course.fee)}</span>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold mb-2 text-sm text-foreground">Course Content:</h4>
          <ul className="space-y-1">
            {course.content.slice(0, 3).map((item, idx) => (
              <li key={idx} className="text-sm text-muted-foreground flex items-start">
                <span className="text-accent mr-2">•</span>
                {item}
              </li>
            ))}
            {course.content.length > 3 && (
              <li className="text-sm text-muted-foreground">+ {course.content.length - 3} more topics</li>
            )}
          </ul>
        </div>

        <Link to={`/course/${course.id}`}>
          <Button className="w-full group">
            View Details
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
