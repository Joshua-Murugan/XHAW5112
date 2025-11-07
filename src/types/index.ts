export interface Course {
  id: string;
  title: string;
  fee: number;
  durationWeeks: number;
  courseType: 'six-month' | 'six-week';
  purpose: string;
  content: string[];
}

export interface QuoteRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: 'Employer' | 'Employee';
  selectedCourseIds: string[];
  notes?: string;
  createdAt: string;
}

export interface Invoice {
  items: { courseId: string; title: string; fee: number }[];
  subtotal: number;
  discountPercent: number;
  discountAmount: number;
  vatPercent: number;
  vatAmount: number;
  total: number;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  lat: number;
  lng: number;
}
