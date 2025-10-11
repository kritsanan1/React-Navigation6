
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

interface MetricData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: string;
}

interface ConnectedAccount {
  platform: string;
  icon: string;
  color: string;
  connected: boolean;
}

export default function DashboardScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [metrics, setMetrics] = useState<MetricData[]>([
    { title: 'Total Followers', value: '24.5K', change: '+12.5%', isPositive: true, icon: '👥' },
    { title: 'Engagement Rate', value: '4.2%', change: '+0.8%', isPositive: true, icon: '❤️' },
    { title: 'Total Reach', value: '156K', change: '+23%', isPositive: true, icon: '📈' },
    { title: 'Posts This Week', value: '12', change: '-3', isPositive: false, icon: '📝' },
  ]);

  const [accounts] = useState<ConnectedAccount[]>([
    { platform: 'Instagram', icon: '📷', color: '#E1306C', connected: true },
    { platform: 'Twitter', icon: '🐦', color: '#1DA1F2', connected: true },
    { platform: 'Facebook', icon: '📘', color: '#4267B2', connected: true },
    { platform: 'LinkedIn', icon: '💼', color: '#0077B5', connected: false },
  ]);

  const onRefresh = async () => {
    setRefreshing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#5451D6" />
        }
      >
        <LinearGradient
          colors={['#8B78FF', '#5451D6']}
          style={styles.headerGradient}
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Good Morning 👋</Text>
              <Text style={styles.userName}>Sarah Williams</Text>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <Text style={styles.notificationIcon}>🔔</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connected Accounts</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.accountsScroll}>
            {accounts.map((account, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.accountCard,
                  { borderColor: account.color },
                  !account.connected && styles.accountCardDisconnected,
                ]}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <Text style={styles.accountIcon}>{account.icon}</Text>
                <Text style={styles.accountName}>{account.platform}</Text>
                {account.connected && (
                  <View style={[styles.statusDot, { backgroundColor: account.color }]} />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Metrics</Text>
          <View style={styles.metricsGrid}>
            {metrics.map((metric, index) => (
              <View key={index} style={styles.metricCard}>
                <Text style={styles.metricIcon}>{metric.icon}</Text>
                <Text style={styles.metricTitle}>{metric.title}</Text>
                <Text style={styles.metricValue}>{metric.value}</Text>
                <View style={styles.changeRow}>
                  <Text style={[styles.changeText, metric.isPositive ? styles.positive : styles.negative]}>
                    {metric.change}
                  </Text>
                  <Text style={styles.changeLabel}>vs last week</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
          </View>
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
            >
              <LinearGradient
                colors={['#8B78FF', '#5451D6']}
                style={styles.actionGradient}
              >
                <Text style={styles.actionIcon}>✍️</Text>
                <Text style={styles.actionText}>Create Post</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
            >
              <LinearGradient
                colors={['#FF6B6B', '#EE5A6F']}
                style={styles.actionGradient}
              >
                <Text style={styles.actionIcon}>📊</Text>
                <Text style={styles.actionText}>Analytics</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {[1, 2, 3].map((item) => (
            <View key={item} style={styles.activityCard}>
              <View style={styles.activityIcon}>
                <Text style={styles.activityEmoji}>📷</Text>
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>New post published</Text>
                <Text style={styles.activityTime}>2 hours ago • Instagram</Text>
              </View>
              <Text style={styles.activityValue}>+245</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  headerGradient: {
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  greeting: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 4,
  },
  notificationButton: {
    position: 'relative',
    width: 44,
    height: 44,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationIcon: {
    fontSize: 20,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },
  accountsScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  accountCard: {
    width: 120,
    height: 100,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginRight: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    position: 'relative',
  },
  accountCardDisconnected: {
    opacity: 0.5,
    borderStyle: 'dashed',
  },
  accountIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  accountName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  statusDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  metricCard: {
    width: (width - 52) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    margin: 6,
  },
  metricIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  metricTitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
    marginRight: 4,
  },
  positive: {
    color: '#4CAF50',
  },
  negative: {
    color: '#FF6B6B',
  },
  changeLabel: {
    fontSize: 10,
    color: '#999',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  actionGradient: {
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  activityIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#F5F5F5',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityEmoji: {
    fontSize: 24,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
    color: '#999',
  },
  activityValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4CAF50',
  },
});
