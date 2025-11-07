import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';

const allCourses = [
  { id: 'first-aid', title: 'First Aid', fee: 1500 },
  { id: 'sewing', title: 'Sewing', fee: 1500 },
  { id: 'landscaping', title: 'Landscaping', fee: 1500 },
  { id: 'life-skills', title: 'Life Skills', fee: 1500 },
  { id: 'child-minding', title: 'Child Minding', fee: 750 },
  { id: 'cooking', title: 'Cooking', fee: 750 },
  { id: 'garden-maintenance', title: 'Garden Maintenance', fee: 750 },
];

export default function CalculateFees() {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const router = useRouter();

  const toggleCourse = (courseId: string) => {
    setSelectedCourses(prev => 
      prev.includes(courseId) 
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  const calculateTotal = () => {
    const subtotal = selectedCourses.reduce((total, id) => {
      const course = allCourses.find(c => c.id === id);
      return total + (course?.fee || 0);
    }, 0);

    let discount = 0;
    if (selectedCourses.length === 2) discount = 0.05;
    else if (selectedCourses.length === 3) discount = 0.10;
    else if (selectedCourses.length > 3) discount = 0.15;

    const discountAmount = subtotal * discount;
    const total = subtotal - discountAmount;
    const vat = total * 0.15;
    const totalWithVAT = total + vat;

    return { subtotal, discount, discountAmount, total, vat, totalWithVAT };
  };

  const handleGenerateInvoice = () => {
    if (selectedCourses.length === 0) {
      Alert.alert('No Courses Selected', 'Please select at least one course to generate an invoice.');
      return;
    }
    Alert.alert('Invoice', 'Invoice generation coming soon!');
  };

  const totals = calculateTotal();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Calculate Course Fees</Text>
        <Text style={styles.headerSubtitle}>
          Select your courses and see the total cost with discounts.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Courses</Text>
        {allCourses.map(course => (
          <TouchableOpacity
            key={course.id}
            style={[
              styles.courseItem,
              selectedCourses.includes(course.id) && styles.courseItemSelected
            ]}
            onPress={() => toggleCourse(course.id)}
          >
            <View style={styles.checkbox}>
              {selectedCourses.includes(course.id) && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </View>
            <View style={styles.courseInfo}>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.courseFee}>R{course.fee}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {selectedCourses.length > 0 && (
        <View style={styles.summarySection}>
          <Text style={styles.summaryTitle}>Fee Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal:</Text>
            <Text style={styles.summaryValue}>R{totals.subtotal.toFixed(2)}</Text>
          </View>

          {totals.discount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                Discount ({(totals.discount * 100).toFixed(0)}%):
              </Text>
              <Text style={[styles.summaryValue, styles.discountText]}>
                -R{totals.discountAmount.toFixed(2)}
              </Text>
            </View>
          )}

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total (excl. VAT):</Text>
            <Text style={styles.summaryValue}>R{totals.total.toFixed(2)}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>VAT (15%):</Text>
            <Text style={styles.summaryValue}>R{totals.vat.toFixed(2)}</Text>
          </View>

          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total (incl. VAT):</Text>
            <Text style={styles.totalValue}>R{totals.totalWithVAT.toFixed(2)}</Text>
          </View>

          <TouchableOpacity 
            style={styles.invoiceButton}
            onPress={handleGenerateInvoice}
          >
            <Text style={styles.invoiceButtonText}>Generate Invoice</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.discountInfo}>
        <Text style={styles.discountTitle}>💰 Discount Information</Text>
        <Text style={styles.discountText}>• 2 courses: 5% discount</Text>
        <Text style={styles.discountText}>• 3 courses: 10% discount</Text>
        <Text style={styles.discountText}>• 4+ courses: 15% discount</Text>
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
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666666',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  courseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  courseItemSelected: {
    borderColor: '#001489',
    backgroundColor: '#F0F4FF',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#001489',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkmark: {
    color: '#001489',
    fontSize: 16,
    fontWeight: 'bold',
  },
  courseInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  courseTitle: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '500',
  },
  courseFee: {
    fontSize: 16,
    color: '#FFB81C',
    fontWeight: 'bold',
  },
  summarySection: {
    margin: 20,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666666',
  },
  summaryValue: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '500',
  },
  discountText: {
    color: '#007A4D',
  },
  totalRow: {
    borderTopWidth: 2,
    borderTopColor: '#E5E5E5',
    paddingTop: 12,
    marginTop: 12,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#001489',
  },
  invoiceButton: {
    backgroundColor: '#001489',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  invoiceButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  discountInfo: {
    margin: 20,
    backgroundColor: '#FFF9E6',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFB81C',
  },
  discountTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
  },
});
