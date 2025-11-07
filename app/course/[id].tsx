import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

const courses = [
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

export default function CourseDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const course = courses.find(c => c.id === id);

  if (!course) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Course not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{course.title}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {course.courseType === 'six-month' ? '6 Months' : '6 Weeks'}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Course Purpose</Text>
        <Text style={styles.text}>{course.purpose}</Text>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Duration</Text>
          <Text style={styles.infoValue}>{course.durationWeeks} weeks</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Fee</Text>
          <Text style={styles.infoValue}>R{course.fee}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What You'll Learn</Text>
        {course.content.map((item, idx) => (
          <View key={idx} style={styles.contentItem}>
            <Text style={styles.bullet}>✓</Text>
            <Text style={styles.contentText}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.enrollButton}
          onPress={() => router.push('/calculate-fees')}
        >
          <Text style={styles.enrollButtonText}>Enroll Now</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.contactButton}
          onPress={() => router.push('/contact')}
        >
          <Text style={styles.contactButtonText}>Contact Us</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 20,
    backgroundColor: '#001489',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
  },
  badge: {
    backgroundColor: '#FFB81C',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },
  infoSection: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  infoCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#001489',
  },
  contentItem: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  bullet: {
    color: '#007A4D',
    fontSize: 18,
    marginRight: 12,
    fontWeight: 'bold',
  },
  contentText: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
  buttonContainer: {
    padding: 20,
    gap: 12,
  },
  enrollButton: {
    backgroundColor: '#001489',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  enrollButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  contactButton: {
    backgroundColor: '#007A4D',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 18,
    color: '#DE3831',
    textAlign: 'center',
    padding: 20,
  },
});
