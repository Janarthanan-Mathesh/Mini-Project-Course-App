import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { academicCourses, universalCourses } from '../data/mockData';

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();

  const recentCourses = [...academicCourses.slice(0, 2), ...universalCourses.slice(0, 2)];

  const CourseCard = ({ course }) => (
    <TouchableOpacity style={styles.courseCard}>
      <View style={styles.courseHeader}>
        <Ionicons 
          name={course.type === 'academic' ? 'school-outline' : 'globe-outline'} 
          size={24} 
          color="#4A90E2" 
        />
        <View style={styles.courseTypeTag}>
          <Text style={styles.courseTypeText}>
            {course.type === 'academic' ? 'Academic' : course.provider}
          </Text>
        </View>
      </View>
      <Text style={styles.courseTitle} numberOfLines={2}>
        {course.courseName || course.courseCode}
      </Text>
      <Text style={styles.courseDescription} numberOfLines={2}>
        {course.description}
      </Text>
      {course.type === 'academic' && (
        <Text style={styles.courseFaculty}>Faculty: {course.faculty}</Text>
      )}
      {course.type === 'universal' && (
        <View style={styles.courseInfo}>
          <Text style={styles.courseInfoText}>⭐ {course.rating}</Text>
          <Text style={styles.courseInfoText}>• {course.duration}</Text>
          <Text style={styles.courseInfoText}>• {course.skillLevel}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Welcome Section */}
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>Welcome back,</Text>
        <Text style={styles.userName}>{user?.username || 'Student'}!</Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="book-outline" size={30} color="#4A90E2" />
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>Enrolled</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="checkmark-circle-outline" size={30} color="#27AE60" />
          <Text style={styles.statNumber}>2</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="trophy-outline" size={30} color="#F39C12" />
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Certificates</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Academic')}
          >
            <Ionicons name="school-outline" size={24} color="#4A90E2" />
            <Text style={styles.actionText}>Academic Courses</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Universal')}
          >
            <Ionicons name="globe-outline" size={24} color="#4A90E2" />
            <Text style={styles.actionText}>Universal Courses</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recently Accessed */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recently Accessed</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Dashboard')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        {recentCourses.map((course, index) => (
          <CourseCard key={index} course={course} />
        ))}
      </View>

      {/* Progress Overview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Progress Overview</Text>
        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>Overall Completion</Text>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBar, { width: '62%' }]} />
          </View>
          <Text style={styles.progressText}>62% Complete</Text>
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
  welcomeContainer: {
    backgroundColor: '#4A90E2',
    padding: 20,
    paddingTop: 10,
  },
  welcomeText: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    marginTop: -20,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 4,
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
  seeAll: {
    color: '#4A90E2',
    fontSize: 14,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionText: {
    marginTop: 10,
    fontSize: 14,
    color: '#2C3E50',
    textAlign: 'center',
  },
  courseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  courseTypeTag: {
    backgroundColor: '#E8F4FD',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  courseTypeText: {
    color: '#4A90E2',
    fontSize: 12,
    fontWeight: '600',
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  courseDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 8,
  },
  courseFaculty: {
    fontSize: 13,
    color: '#95A5A6',
    fontStyle: 'italic',
  },
  courseInfo: {
    flexDirection: 'row',
    marginTop: 8,
  },
  courseInfoText: {
    fontSize: 12,
    color: '#7F8C8D',
    marginRight: 10,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 15,
  },
  progressBarContainer: {
    height: 10,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4A90E2',
    borderRadius: 5,
  },
  progressText: {
    fontSize: 14,
    color: '#7F8C8D',
    textAlign: 'center',
  },
});

export default HomeScreen;
