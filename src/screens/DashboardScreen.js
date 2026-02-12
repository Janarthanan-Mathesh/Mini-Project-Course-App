import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { academicCourses, universalCourses, enrolledCoursesData } from '../data/mockData';

const DashboardScreen = () => {
  const allCourses = [...academicCourses, ...universalCourses];
  
  const enrolledCourses = enrolledCoursesData.map(enrolled => {
    const course = allCourses.find(c => c.id === enrolled.courseId);
    return { ...course, ...enrolled };
  });

  const ongoingCourses = enrolledCourses.filter(c => c.status === 'ongoing');
  const completedCourses = enrolledCourses.filter(c => c.status === 'completed');

  const CourseProgressCard = ({ course }) => (
    <View style={styles.courseCard}>
      <View style={styles.courseCardHeader}>
        <View style={{ flex: 1 }}>
          <Text style={styles.courseCardTitle} numberOfLines={2}>
            {course.courseName || course.courseCode}
          </Text>
          <View style={styles.courseTypeTag}>
            <Text style={styles.courseTypeText}>
              {course.type === 'academic' ? 'Academic' : course.provider}
            </Text>
          </View>
        </View>
        <View style={styles.progressCircle}>
          <Text style={styles.progressPercentage}>{course.progress}%</Text>
        </View>
      </View>
      
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${course.progress}%` }]} />
      </View>
      
      <View style={styles.courseCardFooter}>
        <Text style={styles.lastAccessedText}>
          Last accessed: {course.lastAccessed}
        </Text>
        <TouchableOpacity style={styles.continueButton}>
          <Text style={styles.continueButtonText}>Continue</Text>
          <Ionicons name="arrow-forward" size={16} color="#4A90E2" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const CompletedCourseCard = ({ course }) => (
    <View style={styles.completedCard}>
      <Ionicons name="checkmark-circle" size={40} color="#27AE60" />
      <View style={styles.completedCardContent}>
        <Text style={styles.completedCardTitle} numberOfLines={1}>
          {course.courseName || course.courseCode}
        </Text>
        <Text style={styles.completedCardSubtitle}>
          {course.type === 'academic' ? 'Academic' : course.provider}
        </Text>
      </View>
      <TouchableOpacity style={styles.certificateButton}>
        <Ionicons name="ribbon-outline" size={20} color="#4A90E2" />
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Ionicons name="book" size={30} color="#4A90E2" />
          <Text style={styles.summaryNumber}>{enrolledCourses.length}</Text>
          <Text style={styles.summaryLabel}>Total Enrolled</Text>
        </View>
        <View style={styles.summaryCard}>
          <Ionicons name="time" size={30} color="#F39C12" />
          <Text style={styles.summaryNumber}>{ongoingCourses.length}</Text>
          <Text style={styles.summaryLabel}>In Progress</Text>
        </View>
        <View style={styles.summaryCard}>
          <Ionicons name="trophy" size={30} color="#27AE60" />
          <Text style={styles.summaryNumber}>{completedCourses.length}</Text>
          <Text style={styles.summaryLabel}>Completed</Text>
        </View>
      </View>

      {/* Ongoing Courses */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ongoing Courses</Text>
        {ongoingCourses.length > 0 ? (
          ongoingCourses.map((course, index) => (
            <CourseProgressCard key={index} course={course} />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="book-outline" size={50} color="#BDC3C7" />
            <Text style={styles.emptyStateText}>No ongoing courses</Text>
          </View>
        )}
      </View>

      {/* Completed Courses */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Completed Courses</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>
        {completedCourses.length > 0 ? (
          completedCourses.map((course, index) => (
            <CompletedCourseCard key={index} course={course} />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="checkmark-circle-outline" size={50} color="#BDC3C7" />
            <Text style={styles.emptyStateText}>No completed courses yet</Text>
            <Text style={styles.emptyStateSubtext}>
              Complete your enrolled courses to see them here
            </Text>
          </View>
        )}
      </View>

      {/* Certificates Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Certificates</Text>
        <View style={styles.certificatesContainer}>
          <Ionicons name="ribbon" size={60} color="#F39C12" />
          <Text style={styles.certificatesText}>3 Certificates Earned</Text>
          <TouchableOpacity style={styles.viewCertificatesButton}>
            <Text style={styles.viewCertificatesButtonText}>View All Certificates</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  summaryContainer: {
    flexDirection: 'row',
    padding: 15,
    justifyContent: 'space-between',
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 10,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 5,
    textAlign: 'center',
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
  },
  viewAll: {
    color: '#4A90E2',
    fontSize: 14,
    fontWeight: '600',
  },
  courseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courseCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  courseCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  courseTypeTag: {
    backgroundColor: '#E8F4FD',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  courseTypeText: {
    color: '#4A90E2',
    fontSize: 11,
    fontWeight: '600',
  },
  progressCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E8F4FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressPercentage: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 15,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4A90E2',
    borderRadius: 4,
  },
  courseCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastAccessedText: {
    fontSize: 12,
    color: '#95A5A6',
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#4A90E2',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 5,
  },
  completedCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  completedCardContent: {
    flex: 1,
    marginLeft: 15,
  },
  completedCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  completedCardSubtitle: {
    fontSize: 13,
    color: '#7F8C8D',
  },
  certificateButton: {
    padding: 8,
  },
  certificatesContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  certificatesText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
    marginTop: 15,
    marginBottom: 20,
  },
  viewCertificatesButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
  },
  viewCertificatesButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#7F8C8D',
    marginTop: 15,
  },
  emptyStateSubtext: {
    fontSize: 13,
    color: '#95A5A6',
    marginTop: 8,
    textAlign: 'center',
  },
});

export default DashboardScreen;
