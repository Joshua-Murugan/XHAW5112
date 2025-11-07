import { Course } from '@/types';

export const courses: Course[] = [
  {
    id: 'first-aid',
    title: 'First Aid',
    fee: 1500,
    durationWeeks: 24,
    courseType: 'six-month',
    purpose: 'To provide first aid awareness and basic life support',
    content: [
      'Wounds and bleeding',
      'Burns and fractures',
      'Emergency scene management',
      'Cardiopulmonary Resuscitation (CPR)',
      'Respiratory distress e.g., choking',
    ],
  },
  {
    id: 'sewing',
    title: 'Sewing',
    fee: 1500,
    durationWeeks: 24,
    courseType: 'six-month',
    purpose: 'To provide alterations and new garment tailoring services',
    content: [
      'Types of stitches',
      'Threading a sewing machine',
      'Sewing buttons, zips, hems and seams',
      'Alterations',
      'Designing and sewing new garments',
    ],
  },
  {
    id: 'landscaping',
    title: 'Landscaping',
    fee: 1500,
    durationWeeks: 24,
    courseType: 'six-month',
    purpose: 'To provide landscaping services for new and established gardens',
    content: [
      'Indigenous and exotic plants and trees',
      'Fixed structures (fountains, statues, benches)',
      'Balancing of plants and trees in a garden',
      'Aesthetics of plant shapes and colours',
      'Garden layout',
    ],
  },
  {
    id: 'life-skills',
    title: 'Life Skills',
    fee: 1500,
    durationWeeks: 24,
    courseType: 'six-month',
    purpose: 'To provide skills to navigate basic life necessities',
    content: [
      'Opening a bank account',
      'Basic labour law (know your rights)',
      'Basic reading and writing literacy',
      'Basic numeric literacy',
    ],
  },
  {
    id: 'child-minding',
    title: 'Child Minding',
    fee: 750,
    durationWeeks: 6,
    courseType: 'six-week',
    purpose: 'To provide basic child and baby care',
    content: [
      'Birth to six-month old baby needs',
      'Seven-month to one year old needs',
      'Toddler needs',
      'Educational toys',
    ],
  },
  {
    id: 'cooking',
    title: 'Cooking',
    fee: 750,
    durationWeeks: 6,
    courseType: 'six-week',
    purpose: 'To prepare and cook nutritious family meals',
    content: [
      'Nutritional requirements for a healthy body',
      'Types of protein, carbohydrates and vegetables',
      'Planning meals',
      'Preparation and cooking of meals',
    ],
  },
  {
    id: 'garden-maintenance',
    title: 'Garden Maintenance',
    fee: 750,
    durationWeeks: 6,
    courseType: 'six-week',
    purpose: 'To provide basic knowledge of watering, pruning and planting',
    content: [
      'Water restrictions and the watering requirements of plants',
      'Pruning and propagation of plants',
      'Planting techniques for different plants',
    ],
  },
];

export const sixMonthCourses = courses.filter((c) => c.courseType === 'six-month');
export const sixWeekCourses = courses.filter((c) => c.courseType === 'six-week');
