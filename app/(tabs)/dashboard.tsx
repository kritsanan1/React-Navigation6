import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Good Morning! 👋</Text>
        <Text style={styles.subGreeting}>Here's your social media overview</Text>
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          title="Total Posts"
          value="124"
          icon="document-text-outline"
          gradient={['#8B78FF', '#5451D6']}
        />
        <StatCard
          title="Engagement"
          value="2.4K"
          icon="heart-outline"
          gradient={['#FF6B9D', '#C239B3']}
        />
        <StatCard
          title="Followers"
          value="15.2K"
          icon="people-outline"
          gradient={['#4ECDC4', '#44A08D']}
        />
        <StatCard
          title="Scheduled"
          value="18"
          icon="time-outline"
          gradient={['#FFB347', '#FF8C42']}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <Pressable style={styles.actionButton}>
          <Ionicons name="add-circle-outline" size={24} color="#5451D6" />
          <Text style={styles.actionButtonText}>Create New Post</Text>
        </Pressable>
        <Pressable style={styles.actionButton}>
          <Ionicons name="link-outline" size={24} color="#5451D6" />
          <Text style={styles.actionButtonText}>Connect Account</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function StatCard({ title, value, icon, gradient }: { title: string; value: string; icon: any; gradient: string[] }) {
  return (
    <View style={styles.statCard}>
      <LinearGradient colors={gradient} style={styles.statGradient}>
        <Ionicons name={icon} size={28} color="#FFFFFF" />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statTitle}>{title}</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 14,
    color: '#666',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
  },
  statCard: {
    width: '48%',
    margin: '1%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  statGradient: {
    padding: 20,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  statTitle: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 4,
  },
  section: {
    backgroundColor: '#FFFFFF',
    margin: 12,
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    marginBottom: 12,
  },
  actionButtonText: {
    fontSize: 16,
    color: '#1A1A1A',
    marginLeft: 12,
    fontWeight: '500',
  },
});