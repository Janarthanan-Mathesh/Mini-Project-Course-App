import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { academicCourses } from '../data/mockData';

const AcademicCoursesScreen = () => {
  const [selectedSemester, setSelectedSemester] = useState(3);
  const [registeredCourses, setRegisteredCourses] = useState(['AC001']);

  // Group courses by semester
  const semesters = [...new Set(academicCourses.map(c => c.semester))].sort();
  const filteredCourses = academicCourses.filter(c => c.semester === selectedSemester);

  const handleRegister = (courseId) => {
    if (registeredCourses.includes(courseId)) {
      Alert.alert('Already Registered', 'You are already registered for this course');
    } else {
      setRegisteredCourses([...registeredCourses, courseId]);
      Alert.alert('Success', 'Course registered successfully!');
    }
  };

  const CourseCard = ({ course }) => {
    const isRegistered = registeredCourses.includes(course.id);
    
    return (
      <View style={styles.courseCard}>
        <View style={styles.courseHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.courseCode}>{course.courseCode}</Text>
            <Text style={styles.courseName}>{course.courseName}</Text>
          </View>
          <View style={styles.creditsTag}>
            <Text style={styles.creditsText}>{course.credits} Credits</Text>
          </View>
        </View>

        <View style={styles.courseDetails}>
          <View style={styles.detailRow}>
            <Ionicons name="person-outline" size={16} color="#7F8C8D" />
            <Text style={styles.detailText}>{course.faculty}</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="calendar-outline" size={16} color="#7F8C8D" />
            <Text style={styles.detailText}>Semester {course.semester}</Text>
          </View>
        </View>

        <Text style={styles.courseDescription}>{course.description}</Text>

        <View style={styles.courseActions}>
          <TouchableOpacity 
            style={[
              styles.registerButton,
              isRegistered && styles.registeredButton
            ]}
            onPress={() => handleRegister(course.id)}
            disabled={isRegistered}
          >
            <Ionicons 
              name={isRegistered ? "checkmark-circle" : "add-circle-outline"} 
              size={20} 
              color={isRegistered ? "#27AE60" : "#4A90E2"} 
            />
            <Text style={[
              styles.registerButtonText,
              isRegistered && styles.registeredButtonText
            ]}>
              {isRegistered ? 'Registered' : 'Register'}
            </Text>
          </TouchableOpacity>
          
          {isRegistered && (
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="cloud-upload-outline" size={20} color="#4A90E2" />
              <Text style={styles.iconButtonText}>Upload Certificate</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Info Banner */}
      <View style={styles.infoBanner}>
        <Ionicons name="information-circle-outline" size={20} color="#4A90E2" />
        <Text style={styles.infoBannerText}>
          Academic courses are filtered based on your college email domain
        </Text>
      </View>

      {/* Semester Selector */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.semesterSelector}
      >
        {semesters.map((sem) => (
          <TouchableOpacity
            key={sem}
            style={[
              styles.semesterButton,
              selectedSemester === sem && styles.semesterButtonActive
            ]}
            onPress={() => setSelectedSemester(sem)}
          >
            <Text style={[
              styles.semesterButtonText,
              selectedSemester === sem && styles.semesterButtonTextActive
            ]}>
              Semester {sem}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Courses List */}
      <ScrollView style={styles.coursesList}>
        <Text style={styles.coursesCount}>
          {filteredCourses.length} courses available
        </Text>
        
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  infoBanner: {
    flexDirection: 'row',
    backgroundColor: '#E8F4FD',
    padding: 15,
    alignItems: 'center',
  },
  infoBannerText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: '#2C3E50',
  },
  semesterSelector: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  semesterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginHorizontal: 5,
    borderRadius: 20,
    backgroundColor: '#F5F7FA',
  },
  semesterButtonActive: {
    backgroundColor: '#4A90E2',
  },
  semesterButtonText: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '600',
  },
  semesterButtonTextActive: {
    color: '#FFFFFF',
  },
  coursesList: {
    flex: 1,
    padding: 15,
  },
  coursesCount: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 15,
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
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  courseCode: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '600',
    marginBottom: 5,
  },
  courseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  creditsTag: {
    backgroundColor: '#E8F4FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  creditsText: {
    color: '#4A90E2',
    fontSize: 12,
    fontWeight: '600',
  },
  courseDetails: {
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#7F8C8D',
  },
  courseDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
    marginBottom: 15,
  },
  courseActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  registerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F4FD',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  registeredButton: {
    backgroundColor: '#D5F4E6',
  },
  registerButtonText: {
    marginLeft: 8,
    color: '#4A90E2',
    fontSize: 14,
    fontWeight: '600',
  },
  registeredButtonText: {
    color: '#27AE60',
  },
  iconButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButtonText: {
    marginLeft: 5,
    color: '#4A90E2',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default AcademicCoursesScreen;
