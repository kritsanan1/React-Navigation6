import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, Chip, FAB, SegmentedButtons } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useStore } from '../store/useStore';
import { format, addDays, startOfWeek, addWeeks } from 'date-fns';

const CalendarScreen: React.FC = () => {
  const { posts } = useStore();
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('week');
  const [currentDate, setCurrentDate] = useState(new Date());

  const getWeekDates = () => {
    const start = startOfWeek(currentDate);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  };

  const getDayPosts = (date: Date) => {
    return posts.filter(post => {
      if (!post.scheduledDate) return false;
      const postDate = new Date(post.scheduledDate);
      return format(postDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd');
    });
  };

  const renderWeekView = () => {
    const weekDates = getWeekDates();

    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weekScroll}>
        {weekDates.map((date, index) => {
          const dayPosts = getDayPosts(date);
          const isToday = format(date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');

          return (
            <View key={index} style={styles.dayColumn}>
              <View style={[styles.dayHeader, isToday && styles.todayHeader]}>
                <Text style={[styles.dayName, isToday && styles.todayText]}>
                  {format(date, 'EEE')}
                </Text>
                <Text style={[styles.dayNumber, isToday && styles.todayText]}>
                  {format(date, 'd')}
                </Text>
              </View>

              <ScrollView style={styles.postsContainer}>
                {dayPosts.length === 0 ? (
                  <View style={styles.emptyState}>
                    <MaterialCommunityIcons name="calendar-blank" size={40} color="#CCC" />
                    <Text style={styles.emptyText}>No posts</Text>
                  </View>
                ) : (
                  dayPosts.map((post) => (
                    <Card key={post.id} style={styles.postCard}>
                      <Card.Content style={styles.postContent}>
                        <View style={styles.postTime}>
                          <MaterialCommunityIcons name="clock-outline" size={14} color="#666" />
                          <Text style={styles.timeText}>
                            {format(new Date(post.scheduledDate!), 'HH:mm')}
                          </Text>
                        </View>
                        <Text numberOfLines={2} style={styles.postText}>
                          {post.content}
                        </Text>
                        <View style={styles.platformBadges}>
                          {post.platforms.slice(0, 3).map((platform, idx) => (
                            <Chip
                              key={idx}
                              mode="outlined"
                              compact
                              style={styles.platformChip}
                              textStyle={styles.chipText}
                            >
                              {platform}
                            </Chip>
                          ))}
                        </View>
                        <View style={styles.statusBadge}>
                          <View style={[
                            styles.statusDot,
                            { backgroundColor: post.status === 'scheduled' ? '#4CAF50' : '#FFA726' }
                          ]} />
                          <Text style={styles.statusText}>{post.status}</Text>
                        </View>
                      </Card.Content>
                    </Card>
                  ))
                )}
              </ScrollView>
            </View>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Content Calendar</Text>
        <TouchableOpacity>
          <MaterialCommunityIcons name="filter-variant" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => setCurrentDate(addWeeks(currentDate, -1))}
        >
          <MaterialCommunityIcons name="chevron-left" size={28} color="#8B78FF" />
        </TouchableOpacity>

        <Text style={styles.dateRange}>
          {format(getWeekDates()[0], 'MMM d')} - {format(getWeekDates()[6], 'MMM d, yyyy')}
        </Text>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => setCurrentDate(addWeeks(currentDate, 1))}
        >
          <MaterialCommunityIcons name="chevron-right" size={28} color="#8B78FF" />
        </TouchableOpacity>
      </View>

      <SegmentedButtons
        value={viewMode}
        onValueChange={(value) => setViewMode(value as typeof viewMode)}
        buttons={[
          { value: 'day', label: 'Day', icon: 'calendar-today' },
          { value: 'week', label: 'Week', icon: 'calendar-week' },
          { value: 'month', label: 'Month', icon: 'calendar-month' },
        ]}
        style={styles.viewToggle}
      />

      {renderWeekView()}

      <FAB
        icon="plus"
        style={styles.fab}
        color="#FFF"
        onPress={() => console.log('Add post')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6FF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#FFF',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFF',
  },
  navButton: {
    padding: 8,
  },
  dateRange: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  viewToggle: {
    margin: 15,
  },
  weekScroll: {
    flex: 1,
  },
  dayColumn: {
    width: 160,
    marginHorizontal: 8,
  },
  dayHeader: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#FFF',
    borderRadius: 10,
    marginBottom: 10,
  },
  todayHeader: {
    backgroundColor: '#8B78FF',
  },
  dayName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  dayNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  todayText: {
    color: '#FFF',
  },
  postsContainer: {
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    marginTop: 10,
    color: '#999',
    fontSize: 14,
  },
  postCard: {
    marginBottom: 10,
    borderRadius: 10,
  },
  postContent: {
    padding: 12,
  },
  postTime: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  timeText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  postText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
  },
  platformBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: 8,
  },
  platformChip: {
    height: 24,
  },
  chipText: {
    fontSize: 10,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: '#666',
    textTransform: 'capitalize',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#8B78FF',
  },
});

export default CalendarScreen;
