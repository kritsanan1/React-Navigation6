import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl, Dimensions } from 'react-native';
import { Card, Text, FAB, Surface, Avatar, ProgressBar } from 'react-native-paper';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useStore } from '../store/useStore';
import { useNavigation, CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { StackNavigationProp } from '@react-navigation/stack';
import { MainTabParamList, RootStackParamList } from '../types';

const { width } = Dimensions.get('window');

type DashboardNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Dashboard'>,
  StackNavigationProp<RootStackParamList>
>;

const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<DashboardNavigationProp>();
  const { dashboardMetrics, setDashboardMetrics, socialAccounts } = useStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    const mockMetrics = {
      totalFollowers: 125430,
      totalEngagement: 8934,
      totalReach: 45678,
      growthRate: 12.5,
      chartData: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            data: [45, 62, 55, 73, 68, 82, 91],
          },
        ],
      },
    };
    setDashboardMetrics(mockMetrics);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    loadDashboardData();
    setRefreshing(false);
  };

  const chartConfig = {
    backgroundGradientFrom: '#FFFFFF',
    backgroundGradientTo: '#FFFFFF',
    color: (opacity = 1) => `rgba(139, 120, 255, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <MaterialCommunityIcons name="bell-outline" size={24} color="#333" />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#8B78FF']} />
        }
      >
        <Surface style={styles.accountsSection}>
          <Text style={styles.sectionTitle}>Connected Accounts</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.accountsList}>
              {socialAccounts.length === 0 ? (
                <Card style={styles.addAccountCard} onPress={() => navigation.navigate('ConnectAccounts')}>
                  <Card.Content style={styles.addAccountContent}>
                    <MaterialCommunityIcons name="plus-circle" size={40} color="#8B78FF" />
                    <Text style={styles.addAccountText}>Connect Account</Text>
                  </Card.Content>
                </Card>
              ) : (
                socialAccounts.map((account) => (
                  <Surface key={account.id} style={styles.accountCard}>
                    <Avatar.Text size={40} label={account.platform[0].toUpperCase()} />
                    <Text style={styles.accountName}>{account.username}</Text>
                    <Text style={styles.accountFollowers}>{account.followers?.toLocaleString()} followers</Text>
                  </Surface>
                ))
              )}
            </View>
          </ScrollView>
        </Surface>

        <View style={styles.metricsGrid}>
          <Card style={styles.metricCard}>
            <Card.Content>
              <MaterialCommunityIcons name="account-group" size={32} color="#8B78FF" />
              <Text style={styles.metricValue}>{dashboardMetrics?.totalFollowers?.toLocaleString() || '0'}</Text>
              <Text style={styles.metricLabel}>Total Followers</Text>
              <View style={styles.growthContainer}>
                <MaterialCommunityIcons name="trending-up" size={16} color="#4CAF50" />
                <Text style={styles.growthText}>+{dashboardMetrics?.growthRate || 0}%</Text>
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.metricCard}>
            <Card.Content>
              <MaterialCommunityIcons name="heart" size={32} color="#FF4081" />
              <Text style={styles.metricValue}>{dashboardMetrics?.totalEngagement?.toLocaleString() || '0'}</Text>
              <Text style={styles.metricLabel}>Engagement</Text>
              <ProgressBar progress={0.68} color="#FF4081" style={styles.progressBar} />
            </Card.Content>
          </Card>
        </View>

        <View style={styles.metricsGrid}>
          <Card style={styles.metricCard}>
            <Card.Content>
              <MaterialCommunityIcons name="eye" size={32} color="#2196F3" />
              <Text style={styles.metricValue}>{dashboardMetrics?.totalReach?.toLocaleString() || '0'}</Text>
              <Text style={styles.metricLabel}>Total Reach</Text>
            </Card.Content>
          </Card>

          <Card style={styles.metricCard}>
            <Card.Content>
              <MaterialCommunityIcons name="calendar-clock" size={32} color="#FF9800" />
              <Text style={styles.metricValue}>24</Text>
              <Text style={styles.metricLabel}>Scheduled Posts</Text>
            </Card.Content>
          </Card>
        </View>

        {dashboardMetrics?.chartData && (
          <Card style={styles.chartCard}>
            <Card.Content>
              <Text style={styles.chartTitle}>Weekly Engagement</Text>
              <LineChart
                data={dashboardMetrics.chartData}
                width={width - 60}
                height={220}
                chartConfig={chartConfig}
                bezier
                style={styles.chart}
              />
            </Card.Content>
          </Card>
        )}
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        color="#FFF"
        onPress={() => navigation.navigate('CreatePost')}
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
  content: {
    padding: 15,
  },
  accountsSection: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  accountsList: {
    flexDirection: 'row',
    gap: 10,
  },
  accountCard: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: 120,
    elevation: 1,
  },
  accountName: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  accountFollowers: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  addAccountCard: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addAccountContent: {
    alignItems: 'center',
  },
  addAccountText: {
    marginTop: 8,
    color: '#8B78FF',
    fontWeight: '600',
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 15,
  },
  metricCard: {
    flex: 1,
    borderRadius: 10,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#333',
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  growthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  growthText: {
    fontSize: 12,
    color: '#4CAF50',
    marginLeft: 4,
    fontWeight: '600',
  },
  progressBar: {
    marginTop: 10,
    height: 6,
    borderRadius: 3,
  },
  chartCard: {
    borderRadius: 10,
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#8B78FF',
  },
});

export default DashboardScreen;
