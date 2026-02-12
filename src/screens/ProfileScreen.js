import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

const ProfileScreen = ({ navigation }) => {
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [profileData, setProfileData] = useState({
    username: user?.username || 'janarthanan',
    email: user?.email || 'janarthanan.ad23@bitsathy.ac.in',
    phone: user?.phone || '+91 9876543210',
    linkedin: user?.linkedin || 'https://linkedin.com/in/janarthanan',
    github: user?.github || 'https://github.com/janarthanan',
    password: '********',
  });

  const handleSave = () => {
    Alert.alert('Success', 'Profile updated successfully!');
    setIsEditing(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => {
            logout();
            navigation.replace('Login');
          }
        }
      ]
    );
  };

  const handleResetPassword = () => {
    Alert.alert(
      'Reset Password',
      'Password reset link will be sent to your email',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Send Link', onPress: () => Alert.alert('Success', 'Reset link sent!') }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {profileData.username.charAt(0).toUpperCase()}
            </Text>
          </View>
          <TouchableOpacity style={styles.editAvatarButton}>
            <Ionicons name="camera" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        <Text style={styles.headerName}>{profileData.username}</Text>
        <Text style={styles.headerEmail}>{profileData.email}</Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => setIsEditing(!isEditing)}
        >
          <Ionicons 
            name={isEditing ? "close-circle-outline" : "create-outline"} 
            size={20} 
            color="#4A90E2" 
          />
          <Text style={styles.actionButtonText}>
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Profile Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>

        {/* Username */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Username</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color="#7F8C8D" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={profileData.username}
              onChangeText={(text) => setProfileData({...profileData, username: text})}
              editable={isEditing}
            />
          </View>
        </View>

        {/* Email */}
        <View style={styles.inputGroup}>
          <View style={styles.labelWithBadge}>
            <Text style={styles.inputLabel}>Email</Text>
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark-circle" size={14} color="#27AE60" />
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          </View>
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color="#7F8C8D" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={profileData.email}
              editable={false}
            />
          </View>
        </View>

        {/* Phone */}
        <View style={styles.inputGroup}>
          <View style={styles.labelWithBadge}>
            <Text style={styles.inputLabel}>Phone Number</Text>
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark-circle" size={14} color="#27AE60" />
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          </View>
          <View style={styles.inputContainer}>
            <Ionicons name="call-outline" size={20} color="#7F8C8D" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={profileData.phone}
              onChangeText={(text) => setProfileData({...profileData, phone: text})}
              editable={isEditing}
              keyboardType="phone-pad"
            />
          </View>
        </View>

        {/* Password */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#7F8C8D" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={profileData.password}
              secureTextEntry={!showPassword}
              editable={false}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons 
                name={showPassword ? "eye-outline" : "eye-off-outline"} 
                size={20} 
                color="#7F8C8D" 
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity 
            style={styles.resetPasswordButton}
            onPress={handleResetPassword}
          >
            <Text style={styles.resetPasswordText}>Reset Password</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Social Links */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Social Links</Text>

        {/* LinkedIn */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>LinkedIn</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="logo-linkedin" size={20} color="#0077B5" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={profileData.linkedin}
              onChangeText={(text) => setProfileData({...profileData, linkedin: text})}
              editable={isEditing}
              placeholder="LinkedIn profile URL"
            />
          </View>
        </View>

        {/* GitHub */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>GitHub</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="logo-github" size={20} color="#333" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={profileData.github}
              onChangeText={(text) => setProfileData({...profileData, github: text})}
              editable={isEditing}
              placeholder="GitHub profile URL"
            />
          </View>
        </View>
      </View>

      {/* Account Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Activity</Text>
        <View style={styles.activityCard}>
          <View style={styles.activityRow}>
            <Text style={styles.activityLabel}>Last Login</Text>
            <Text style={styles.activityValue}>Feb 12, 2026 10:30 AM</Text>
          </View>
          <View style={styles.activityRow}>
            <Text style={styles.activityLabel}>Account Created</Text>
            <Text style={styles.activityValue}>Jan 15, 2024</Text>
          </View>
          <View style={styles.activityRow}>
            <Text style={styles.activityLabel}>Total Courses</Text>
            <Text style={styles.activityValue}>5 Enrolled</Text>
          </View>
        </View>
      </View>

      {/* Save Button (shown when editing) */}
      {isEditing && (
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      )}

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color="#E74C3C" />
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  profileHeader: {
    backgroundColor: '#4A90E2',
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#2C3E50',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  headerName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  headerEmail: {
    fontSize: 14,
    color: '#E8F4FD',
  },
  actionButtons: {
    padding: 20,
  },
  actionButton: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionButtonText: {
    marginLeft: 8,
    color: '#4A90E2',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 8,
    fontWeight: '600',
  },
  labelWithBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
    backgroundColor: '#D5F4E6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  verifiedText: {
    marginLeft: 4,
    fontSize: 11,
    color: '#27AE60',
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#2C3E50',
  },
  resetPasswordButton: {
    marginTop: 8,
    alignSelf: 'flex-end',
  },
  resetPasswordText: {
    color: '#4A90E2',
    fontSize: 13,
    fontWeight: '600',
  },
  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F7FA',
  },
  activityLabel: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  activityValue: {
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#27AE60',
    borderRadius: 25,
    paddingVertical: 15,
    marginHorizontal: 20,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoutButton: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E74C3C',
    borderRadius: 25,
    paddingVertical: 15,
    marginHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutButtonText: {
    marginLeft: 8,
    color: '#E74C3C',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ProfileScreen;
