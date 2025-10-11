
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

type ViewMode = 'month' | 'week' | 'day';

interface ScheduledPost {
  id: string;
  title: string;
  platform: string;
  time: string;
  status: 'draft' | 'scheduled' | 'published';
  icon: string;
}

export default function CalendarScreen() {
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  const posts: ScheduledPost[] = [
    { id: '1', title: 'Summer Sale Announcement', platform: 'Instagram', time: '10:00 AM', status: 'scheduled', icon: '📷' },
    { id: '2', title: 'Product Launch Tweet', platform: 'Twitter', time: '2:00 PM', status: 'scheduled', icon: '🐦' },
    { id: '3', title: 'Behind the Scenes', platform: 'Facebook', time: '4:30 PM', status: 'draft', icon: '📘' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return '#FFA726';
      case 'scheduled': return '#42A5F5';
      case 'published': return '#66BB6A';
      default: return '#999';
    }
  };

  const changeViewMode = (mode: ViewMode) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setViewMode(mode);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Content Calendar</Text>
        <View style={styles.viewModeButtons}>
          {(['month', 'week', 'day'] as ViewMode[]).map((mode) => (
            <TouchableOpacity
              key={mode}
              style={[styles.viewModeButton, viewMode === mode && styles.viewModeButtonActive]}
              onPress={() => changeViewMode(mode)}
            >
              <Text style={[styles.viewModeText, viewMode === mode && styles.viewModeTextActive]}>
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.calendarContainer}>
          <View style={styles.monthHeader}>
            <TouchableOpacity style={styles.navButton}>
              <Text style={styles.navButtonText}>←</Text>
            </TouchableOpacity>
            <Text style={styles.monthTitle}>January 2025</Text>
            <TouchableOpacity style={styles.navButton}>
              <Text style={styles.navButtonText}>→</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.weekDays}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <Text key={day} style={styles.weekDay}>{day}</Text>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {Array.from({ length: 35 }, (_, i) => {
              const dayNumber = i - 2;
              const hasPost = dayNumber === 15 || dayNumber === 18 || dayNumber === 22;
              
              return (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.dayCell,
                    dayNumber === new Date().getDate() && styles.dayToday,
                  ]}
                  onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                >
                  <Text style={[
                    styles.dayNumber,
                    dayNumber === new Date().getDate() && styles.dayTodayText,
                  ]}>
                    {dayNumber > 0 && dayNumber <= 31 ? dayNumber : ''}
                  </Text>
                  {hasPost && <View style={styles.postIndicator} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.postsSection}>
          <Text style={styles.sectionTitle}>Scheduled Posts - Today</Text>
          {posts.map((post) => (
            <View key={post.id} style={styles.postCard}>
              <View style={[styles.statusBar, { backgroundColor: getStatusColor(post.status) }]} />
              <View style={styles.postContent}>
                <View style={styles.postHeader}>
                  <Text style={styles.postIcon}>{post.icon}</Text>
                  <View style={styles.postInfo}>
                    <Text style={styles.postTitle}>{post.title}</Text>
                    <Text style={styles.postMeta}>{post.platform} • {post.time}</Text>
                  </View>
                </View>
                <View style={styles.postActions}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionButtonText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionButtonText}>Preview</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab}>
        <LinearGradient
          colors={['#8B78FF', '#5451D6']}
          style={styles.fabGradient}
        >
          <Text style={styles.fabIcon}>➕</Text>
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },
  viewModeButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  viewModeButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  viewModeButtonActive: {
    backgroundColor: '#5451D6',
  },
  viewModeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  viewModeTextActive: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  calendarContainer: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 16,
    padding: 16,
  },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  navButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonText: {
    fontSize: 18,
    color: '#5451D6',
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  weekDays: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  weekDay: {
    width: (width - 64) / 7,
    textAlign: 'center',
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: (width - 64) / 7,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dayToday: {
    backgroundColor: '#5451D6',
    borderRadius: 24,
  },
  dayNumber: {
    fontSize: 14,
    color: '#333',
  },
  dayTodayText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  postIndicator: {
    position: 'absolute',
    bottom: 8,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#5451D6',
  },
  postsSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },
  postCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  statusBar: {
    width: 4,
  },
  postContent: {
    flex: 1,
    padding: 16,
  },
  postHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  postIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  postInfo: {
    flex: 1,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  postMeta: {
    fontSize: 12,
    color: '#999',
  },
  postActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#F5F5F5',
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5451D6',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
});
