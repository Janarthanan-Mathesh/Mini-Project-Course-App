import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { universalCourses } from '../data/mockData';

const UniversalCoursesScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [registeredCourses, setRegisteredCourses] = useState(['UC001', 'UC003']);
  const [wishlist, setWishlist] = useState([]);

  const providers = ['All', ...new Set(universalCourses.map(c => c.provider))];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  // Filter courses
  const filteredCourses = universalCourses.filter(course => {
    const matchesSearch = course.courseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProvider = selectedProvider === 'All' || course.provider === selectedProvider;
    const matchesLevel = selectedLevel === 'All' || course.skillLevel === selectedLevel;
    return matchesSearch && matchesProvider && matchesLevel;
  });

  // Sort: registered first
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    const aRegistered = registeredCourses.includes(a.id);
    const bRegistered = registeredCourses.includes(b.id);
    return bRegistered - aRegistered;
  });

  const handleRegister = (courseId) => {
    if (registeredCourses.includes(courseId)) {
      Alert.alert('Already Registered', 'You are already registered for this course');
    } else {
      setRegisteredCourses([...registeredCourses, courseId]);
      Alert.alert('Success', 'Course registered successfully!');
    }
  };

  const toggleWishlist = (courseId) => {
    if (wishlist.includes(courseId)) {
      setWishlist(wishlist.filter(id => id !== courseId));
    } else {
      setWishlist([...wishlist, courseId]);
      Alert.alert('Added to Wishlist', 'Course added to your wishlist');
    }
  };

  const CourseCard = ({ course }) => {
    const isRegistered = registeredCourses.includes(course.id);
    const inWishlist = wishlist.includes(course.id);
    
    return (
      <View style={styles.courseCard}>
        {isRegistered && (
          <View style={styles.registeredBadge}>
            <Text style={styles.registeredBadgeText}>Enrolled</Text>
          </View>
        )}
        
        <View style={styles.courseHeader}>
          <View style={styles.providerTag}>
            <Text style={styles.providerText}>{course.provider}</Text>
          </View>
          <TouchableOpacity onPress={() => toggleWishlist(course.id)}>
            <Ionicons 
              name={inWishlist ? "heart" : "heart-outline"} 
              size={24} 
              color={inWishlist ? "#E74C3C" : "#BDC3C7"} 
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.courseName}>{course.courseName}</Text>
        <Text style={styles.courseDescription} numberOfLines={2}>
          {course.description}
        </Text>

        <View style={styles.courseInfo}>
          <View style={styles.infoItem}>
            <Ionicons name="star" size={16} color="#F39C12" />
            <Text style={styles.infoText}>{course.rating}</Text>
            <Text style={styles.infoSubtext}>({course.reviews.toLocaleString()})</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={16} color="#7F8C8D" />
            <Text style={styles.infoText}>{course.duration}</Text>
          </View>
        </View>

        <View style={styles.courseMeta}>
          <View style={styles.levelTag}>
            <Text style={styles.levelText}>{course.skillLevel}</Text>
          </View>
          <Text style={styles.priceText}>{course.price}</Text>
        </View>

        {isRegistered && (
          <View style={styles.progressSection}>
            <Text style={styles.progressLabel}>Progress</Text>
            <View style={styles.progressBarContainer}>
              <View style={[styles.progressBar, { width: '40%' }]} />
            </View>
            <Text style={styles.progressText}>40%</Text>
          </View>
        )}

        <TouchableOpacity 
          style={[
            styles.actionButton,
            isRegistered && styles.continueButton
          ]}
          onPress={() => isRegistered ? null : handleRegister(course.id)}
        >
          <Text style={styles.actionButtonText}>
            {isRegistered ? 'Continue Learning' : 'Register Now'}
          </Text>
          <Ionicons 
            name={isRegistered ? "play-circle-outline" : "add-circle-outline"} 
            size={20} 
            color="#FFFFFF" 
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#7F8C8D" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search courses..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        {/* Provider Filter */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
        >
          <Text style={styles.filterLabel}>Provider:</Text>
          {providers.map((provider) => (
            <TouchableOpacity
              key={provider}
              style={[
                styles.filterButton,
                selectedProvider === provider && styles.filterButtonActive
              ]}
              onPress={() => setSelectedProvider(provider)}
            >
              <Text style={[
                styles.filterButtonText,
                selectedProvider === provider && styles.filterButtonTextActive
              ]}>
                {provider}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Level Filter */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
        >
          <Text style={styles.filterLabel}>Level:</Text>
          {levels.map((level) => (
            <TouchableOpacity
              key={level}
              style={[
                styles.filterButton,
                selectedLevel === level && styles.filterButtonActive
              ]}
              onPress={() => setSelectedLevel(level)}
            >
              <Text style={[
                styles.filterButtonText,
                selectedLevel === level && styles.filterButtonTextActive
              ]}>
                {level}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Courses List */}
      <ScrollView style={styles.coursesList}>
        <Text style={styles.coursesCount}>
          {sortedCourses.length} courses found
        </Text>
        
        {sortedCourses.map((course) => (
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    margin: 15,
    borderRadius: 25,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 45,
    fontSize: 16,
    color: '#2C3E50',
  },
  filtersContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  filterScroll: {
    paddingHorizontal: 15,
    marginVertical: 5,
  },
  filterLabel: {
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '600',
    marginRight: 10,
    alignSelf: 'center',
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginHorizontal: 5,
    borderRadius: 20,
    backgroundColor: '#F5F7FA',
  },
  filterButtonActive: {
    backgroundColor: '#4A90E2',
  },
  filterButtonText: {
    fontSize: 13,
    color: '#7F8C8D',
    fontWeight: '600',
  },
  filterButtonTextActive: {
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
  registeredBadge: {
    position: 'absolute',
    top: 15,
    left: 15,
    backgroundColor: '#27AE60',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    zIndex: 1,
  },
  registeredBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  providerTag: {
    backgroundColor: '#E8F4FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  providerText: {
    color: '#4A90E2',
    fontSize: 12,
    fontWeight: '600',
  },
  courseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 10,
  },
  courseDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
    marginBottom: 15,
  },
  courseInfo: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  infoText: {
    fontSize: 14,
    color: '#2C3E50',
    marginLeft: 5,
    fontWeight: '600',
  },
  infoSubtext: {
    fontSize: 12,
    color: '#95A5A6',
    marginLeft: 3,
  },
  courseMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  levelTag: {
    backgroundColor: '#FFF3CD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  levelText: {
    color: '#856404',
    fontSize: 12,
    fontWeight: '600',
  },
  priceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27AE60',
  },
  progressSection: {
    marginBottom: 15,
  },
  progressLabel: {
    fontSize: 13,
    color: '#7F8C8D',
    marginBottom: 8,
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 5,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4A90E2',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#4A90E2',
    fontWeight: '600',
  },
  actionButton: {
    flexDirection: 'row',
    backgroundColor: '#4A90E2',
    borderRadius: 25,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueButton: {
    backgroundColor: '#27AE60',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginRight: 8,
  },
});

export default UniversalCoursesScreen;
