import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { useTheme } from '../(tabs)/_layout'; // 👈 import hook
import { lightTheme, darkTheme } from '../theme';

const { width: screenWidth } = Dimensions.get('window');

const jobs = [
  {
    id: 1,
    title: 'Part-time Customer Advisor',
    company: 'Community Bank',
    location: 'Local Branch • Hybrid',
    salary: '$18-22/hour',
    hours: '20-25 hrs/week',
    schedule: 'Flexible',
    experience: 'Entry Level',
    description:
      'Join our welcoming team as a Customer Advisor. Help community members with their banking needs in a supportive environment.',
  },
  {
    id: 2,
    title: 'Retail Sales Associate',
    company: 'Local Store',
    location: 'In-store',
    salary: '$16-18/hour',
    hours: '15-20 hrs/week',
    schedule: 'Weekends',
    experience: 'No Experience Required',
    description:
      'Customer-focused retail position with flexible weekend hours. Training provided.',
  },
];

export default function JobFeed() {
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const [showSurvey, setShowSurvey] = useState(false);
  const { isDark } = useTheme(); // 👈 get theme state
  const theme = isDark ? darkTheme : lightTheme;

  const currentJob = jobs[currentJobIndex];
  const remainingJobs = jobs.length - (currentJobIndex + 1);

  const handleNextJob = () => {
    setCurrentJobIndex((prev) => (prev + 1) % jobs.length);
  };

  const handleApply = () => {
    setShowSurvey(true);
    setTimeout(() => {
      setShowSurvey(false);
      handleNextJob();
    }, 2000);
  };

  const handleReadAloud = () => {
    Alert.alert('🔊 Read Aloud', 'Reading job details aloud...');
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {currentJob ? (
        <>
          {/* Job Card */}
          <View style={styles.cardContainer}>
            <View style={[styles.jobCard, { backgroundColor: theme.card }]}>
              {/* Header */}
              <View style={styles.cardHeader}>
                <Text style={[styles.jobTitle, { color: theme.text }]}>
                  {currentJob.title}
                </Text>
                <Text style={[styles.companyName, { color: theme.accent }]}>
                  {currentJob.company}
                </Text>
                <Text style={[styles.location, { color: theme.secondaryText }]}>
                  {currentJob.location}
                </Text>
              </View>

              {/* Details */}
              <View style={styles.detailsGrid}>
                <View
                  style={[
                    styles.detailItem,
                    {
                      backgroundColor: theme.muted,
                      borderLeftColor: theme.accent,
                    },
                  ]}
                >
                  <Text
                    style={[styles.detailLabel, { color: theme.secondaryText }]}
                  >
                    Salary
                  </Text>
                  <Text style={[styles.detailValue, { color: theme.text }]}>
                    {currentJob.salary}
                  </Text>
                </View>
                <View
                  style={[
                    styles.detailItem,
                    {
                      backgroundColor: theme.muted,
                      borderLeftColor: theme.accent,
                    },
                  ]}
                >
                  <Text
                    style={[styles.detailLabel, { color: theme.secondaryText }]}
                  >
                    Hours
                  </Text>
                  <Text style={[styles.detailValue, { color: theme.text }]}>
                    {currentJob.hours}
                  </Text>
                </View>
                <View
                  style={[
                    styles.detailItem,
                    {
                      backgroundColor: theme.muted,
                      borderLeftColor: theme.accent,
                    },
                  ]}
                >
                  <Text
                    style={[styles.detailLabel, { color: theme.secondaryText }]}
                  >
                    Schedule
                  </Text>
                  <Text style={[styles.detailValue, { color: theme.text }]}>
                    {currentJob.schedule}
                  </Text>
                </View>
                <View
                  style={[
                    styles.detailItem,
                    {
                      backgroundColor: theme.muted,
                      borderLeftColor: theme.accent,
                    },
                  ]}
                >
                  <Text
                    style={[styles.detailLabel, { color: theme.secondaryText }]}
                  >
                    Experience
                  </Text>
                  <Text style={[styles.detailValue, { color: theme.text }]}>
                    {currentJob.experience}
                  </Text>
                </View>
              </View>

              {/* Description */}
              <View style={styles.descriptionSection}>
                <Text style={[styles.descriptionLabel, { color: theme.text }]}>
                  About this role
                </Text>
                <Text
                  style={[
                    styles.descriptionText,
                    { color: theme.secondaryText },
                  ]}
                >
                  {currentJob.description}
                </Text>
              </View>

              {/* Read Aloud Button */}
              <TouchableOpacity
                style={[styles.readAloudBtn, { borderColor: theme.accent }]}
                onPress={handleReadAloud}
              >
                <Text style={[styles.readAloudText, { color: theme.accent }]}>
                  🔊 Read Aloud
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Action Buttons */}
          <View
            style={[styles.actionContainer, { backgroundColor: theme.card }]}
          >
            <TouchableOpacity
              style={[styles.passBtn, { borderColor: theme.accent }]}
              onPress={handleNextJob}
            >
              <Text style={[styles.passBtnText, { color: theme.accent }]}>
                Not Interested
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.applyBtn,
                { backgroundColor: theme.accent },
                showSurvey && styles.applyBtnLoading,
              ]}
              onPress={handleApply}
              disabled={showSurvey}
            >
              <Text style={styles.applyBtnText}>
                {showSurvey ? 'Opening...' : 'Apply Now'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Progress */}
          <View
            style={[styles.progressContainer, { backgroundColor: theme.card }]}
          >
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${((currentJobIndex + 1) / jobs.length) * 100}%`,
                    backgroundColor: theme.accent,
                  },
                ]}
              />
            </View>
            <Text style={[styles.progressText, { color: theme.secondaryText }]}>
              {currentJobIndex + 1} of {jobs.length} jobs • {remainingJobs}{' '}
              remaining
            </Text>
          </View>
        </>
      ) : (
        <Text style={{ color: theme.text }}>No Jobs Found</Text>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  // Card
  cardContainer: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  jobCard: {
    borderRadius: 20,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  cardHeader: { marginBottom: 20 },
  jobTitle: { fontSize: 26, fontWeight: 'bold', marginBottom: 6 },
  companyName: { fontSize: 18, fontWeight: '600', marginBottom: 4 },
  location: { fontSize: 15, fontWeight: '500' },

  // Details
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  detailItem: {
    width: '48%',
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
    borderLeftWidth: 3,
  },
  detailLabel: { fontSize: 13, marginBottom: 2 },
  detailValue: { fontSize: 15, fontWeight: '600' },

  // Description
  descriptionSection: { marginBottom: 16 },
  descriptionLabel: { fontSize: 17, fontWeight: '600', marginBottom: 6 },
  descriptionText: { fontSize: 15, lineHeight: 22 },

  // Read Aloud
  readAloudBtn: {
    borderWidth: 2,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  readAloudText: { fontSize: 17, fontWeight: '600' },

  // Actions
  actionContainer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  passBtn: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  passBtnText: { fontSize: 17, fontWeight: '600' },
  applyBtn: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  applyBtnLoading: { opacity: 0.7 },
  applyBtnText: { fontSize: 17, color: '#FFF', fontWeight: '600' },

  // Progress
  progressContainer: { padding: 16 },
  progressBar: {
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    marginBottom: 6,
  },
  progressFill: { height: '100%' },
  progressText: { textAlign: 'center', fontSize: 13 },
});
