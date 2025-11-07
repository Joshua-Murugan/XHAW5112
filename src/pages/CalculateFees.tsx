import { ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { courses } from '@/data/courses';
import { useApp } from '@/context/AppContext';
import { useState } from 'react';
import { toast } from 'sonner';

export default function CalculateFees() {
  const navigate = useNavigate();
  const { selectedCourses, toggleCourse, clearSelection, isCourseSelected } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    role: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9+\s()-]+$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number format';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.role) {
      newErrors.role = 'Please select your role';
    }

    if (selectedCourses.length === 0) {
      newErrors.courses = 'Please select at least one course';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCalculate = () => {
    if (validateForm()) {
      navigate('/invoice');
    }
  };

  const handleReset = () => {
    setFormData({ name: '', phone: '', email: '', role: '', notes: '' });
    clearSelection();
    setErrors({});
    toast.success('Form reset successfully');
  };

  const handleRequestConsultant = () => {
    if (validateForm()) {
      toast.success('Consultant request submitted! We will contact you soon.');
    }
  };

  return (
    <div className="min-h-screen bg-subtle-gradient py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Calculate Total Fees</h1>
          <p className="text-xl text-muted-foreground">
            Select your courses and enter your details to calculate your total fees with applicable discounts.
          </p>
        </div>

        <Card className="p-6 md:p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Your Information</h2>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
                className={errors.name ? 'border-destructive' : ''}
              />
              {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
            </div>

            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+27 XX XXX XXXX"
                className={errors.phone ? 'border-destructive' : ''}
              />
              {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
            </div>

            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your.email@example.com"
                className={errors.email ? 'border-destructive' : ''}
              />
              {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
            </div>

            <div>
              <Label htmlFor="role">Are you an Employer or Employee? *</Label>
              <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                <SelectTrigger className={errors.role ? 'border-destructive' : ''}>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Employer">Employer</SelectItem>
                  <SelectItem value="Employee">Employee</SelectItem>
                </SelectContent>
              </Select>
              {errors.role && <p className="text-sm text-destructive mt-1">{errors.role}</p>}
            </div>

            <div>
              <Label htmlFor="notes">Additional Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any additional comments or questions?"
                rows={4}
              />
            </div>
          </div>
        </Card>

        <Card className="p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Select Courses</h2>
          {errors.courses && <p className="text-sm text-destructive mb-4">{errors.courses}</p>}
          <div className="space-y-4 mb-6">
            {courses.map((course) => (
              <div key={course.id} className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg">
                <Checkbox
                  id={course.id}
                  checked={isCourseSelected(course.id)}
                  onCheckedChange={() => toggleCourse(course)}
                />
                <label htmlFor={course.id} className="flex-1 cursor-pointer">
                  <div className="font-medium text-foreground">{course.title}</div>
                  <div className="text-sm text-muted-foreground">
                    {course.courseType === 'six-month' ? '6-Month Course' : '6-Week Course'} • R{course.fee}
                  </div>
                </label>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={handleReset} variant="outline" className="flex-1">
              Reset Form
            </Button>
            <Button onClick={handleRequestConsultant} variant="outline" className="flex-1">
              Request Consultant
            </Button>
            <Button onClick={handleCalculate} className="flex-1">
              Calculate Quote
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
