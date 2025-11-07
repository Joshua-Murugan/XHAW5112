import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

const logo = require('../src/assets/logo.png');

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Image source={logo} style={styles.logo} resizeMode="contain" />
        <Text style={styles.heroTitle}>Empowering the Nation</Text>
        <Text style={styles.heroSubtitle}>
          Transform lives through skills development and training
        </Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.primaryButton]}
            onPress={() => router.push('/six-month-courses')}
          >
            <Text style={styles.buttonText}>Explore Six-Month Courses</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.button, styles.secondaryButton]}
            onPress={() => router.push('/six-week-courses')}
          >
            <Text style={styles.buttonText}>View Six-Week Courses</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Story</Text>
        <View style={styles.card}>
          <Text style={styles.cardText}>
            Empowering the Nation was established in 2018 and offers courses in Johannesburg. Hundreds of
            domestic workers and gardeners have been trained on both the six-month long Learnerships and
            six-week Short Skills Training Programmes to empower themselves and provide more marketable skills.
          </Text>
          <Text style={styles.cardText}>
            We believe that everyone deserves the opportunity to develop their skills and create a better
            future for themselves and their families. Our courses are designed to be accessible, practical,
            and directly applicable to real-world employment opportunities.
          </Text>
        </View>
      </View>

      {/* Features Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Why Choose Us</Text>
        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <Text style={styles.featureTitle}>📚 Comprehensive Curriculum</Text>
            <Text style={styles.featureText}>
              Our courses cover essential skills with practical, hands-on training that prepares you for
              real-world employment.
            </Text>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureTitle}>👥 Experienced Instructors</Text>
            <Text style={styles.featureText}>
              Learn from industry professionals who bring years of practical experience and passion for
              teaching.
            </Text>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureTitle}>🏆 Recognized Certification</Text>
            <Text style={styles.featureText}>
              Receive certifications that are valued by employers and open doors to new opportunities.
            </Text>
          </View>
        </View>
      </View>

      {/* CTA Section */}
      <View style={styles.ctaSection}>
        <Text style={styles.ctaTitle}>Ready to Start Your Journey?</Text>
        <Text style={styles.ctaSubtitle}>
          Explore our courses and take the first step towards a brighter future. Calculate your fees and get
          started today.
        </Text>
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]}
          onPress={() => router.push('/calculate-fees')}
        >
          <Text style={styles.buttonText}>Calculate Course Fees</Text>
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
  hero: {
    backgroundColor: '#001489',
    padding: 40,
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
    opacity: 0.9,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  primaryButton: {
    backgroundColor: '#007A4D',
  },
  secondaryButton: {
    backgroundColor: '#FFB81C',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#000000',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333333',
    marginBottom: 12,
  },
  featuresGrid: {
    gap: 16,
  },
  featureCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#000000',
  },
  featureText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666666',
  },
  ctaSection: {
    backgroundColor: '#007A4D',
    padding: 32,
    margin: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  ctaSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
    opacity: 0.9,
  },
});
