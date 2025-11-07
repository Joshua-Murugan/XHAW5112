import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

const sixMonthCourses = [
  {
    id: 'first-aid',
    title: 'First Aid',
    fee: 1500,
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
    purpose: 'To provide skills to navigate basic life necessities',
    content: [
      'Opening a bank account',
      'Basic labour law (know your rights)',
      'Basic reading and writing literacy',
      'Basic numeric literacy',
    ],
  },
];

export default function SixMonthCourses() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Six-Month Courses</Text>
        <Text style={styles.headerSubtitle}>
          Our comprehensive six-month programmes provide in-depth training and certification. 
          Each course costs R1,500 and runs for 24 weeks.
        </Text>
      </View>

      <View style={styles.coursesContainer}>
        {sixMonthCourses.map((course) => (
          <View key={course.id} style={styles.courseCard}>
            <View style={styles.courseHeader}>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>6 Months</Text>
              </View>
            </View>

            <Text style={styles.coursePurpose}>{course.purpose}</Text>

            <View style={styles.courseInfo}>
              <Text style={styles.infoText}>⏱️ 24 weeks</Text>
              <Text style={styles.priceText}>R{course.fee}</Text>
            </View>

            <View style={styles.contentSection}>
              <Text style={styles.contentTitle}>Course Content:</Text>
              {course.content.slice(0, 3).map((item, idx) => (
                <Text key={idx} style={styles.contentItem}>• {item}</Text>
              ))}
              {course.content.length > 3 && (
                <Text style={styles.moreContent}>+ {course.content.length - 3} more topics</Text>
              )}
            </View>

            <TouchableOpacity 
              style={styles.detailsButton}
              onPress={() => router.push(`/course/${course.id}`)}
            >
              <Text style={styles.detailsButtonText}>View Details →</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <TouchableOpacity 
        style={styles.calculateButton}
        onPress={() => router.push('/calculate-fees')}
      >
        <Text style={styles.calculateButtonText}>Calculate Your Total Fees</Text>
      </TouchableOpacity>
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
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },
  coursesContainer: {
    padding: 16,
    gap: 16,
  },
  courseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  courseTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    flex: 1,
  },
  badge: {
    backgroundColor: '#007A4D',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  coursePurpose: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
  },
  courseInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#666666',
  },
  priceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFB81C',
  },
  contentSection: {
    marginBottom: 16,
  },
  contentTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
  },
  contentItem: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  moreContent: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
  detailsButton: {
    backgroundColor: '#001489',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  detailsButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  calculateButton: {
    backgroundColor: '#007A4D',
    margin: 20,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  calculateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
