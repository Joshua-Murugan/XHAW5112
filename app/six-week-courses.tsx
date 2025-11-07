import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

const sixWeekCourses = [
  {
    id: 'child-minding',
    title: 'Child Minding',
    fee: 750,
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
    purpose: 'To provide basic knowledge of watering, pruning and planting',
    content: [
      'Water restrictions and the watering requirements of plants',
      'Pruning and propagation of plants',
      'Planting techniques for different plants',
    ],
  },
];

export default function SixWeekCourses() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Six-Week Short Courses</Text>
        <Text style={styles.headerSubtitle}>
          Our focused six-week programmes provide essential skills training. 
          Each course costs R750 and runs for 6 weeks.
        </Text>
      </View>

      <View style={styles.coursesContainer}>
        {sixWeekCourses.map((course) => (
          <View key={course.id} style={styles.courseCard}>
            <View style={styles.courseHeader}>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>6 Weeks</Text>
              </View>
            </View>

            <Text style={styles.coursePurpose}>{course.purpose}</Text>

            <View style={styles.courseInfo}>
              <Text style={styles.infoText}>⏱️ 6 weeks</Text>
              <Text style={styles.priceText}>R{course.fee}</Text>
            </View>

            <View style={styles.contentSection}>
              <Text style={styles.contentTitle}>Course Content:</Text>
              {course.content.map((item, idx) => (
                <Text key={idx} style={styles.contentItem}>• {item}</Text>
              ))}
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
    backgroundColor: '#FFB81C',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#000000',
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
