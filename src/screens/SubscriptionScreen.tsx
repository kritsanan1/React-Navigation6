import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Button, Surface, ProgressBar, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useStore } from '../store/useStore';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { format } from 'date-fns';

type SubscriptionNavigationProp = StackNavigationProp<RootStackParamList, 'Subscription'>;

const SubscriptionScreen: React.FC = () => {
  const navigation = useNavigation<SubscriptionNavigationProp>();
  const { subscription, setSubscription } = useStore();
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'pro' | 'enterprise'>('pro');

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: 9.99,
      description: 'Perfect for individuals',
      features: [
        '3 connected accounts',
        '50 scheduled posts/month',
        'Basic analytics',
        'Email support',
      ],
      limits: {
        accounts: 3,
        posts: 50,
        used: 2,
      },
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 29.99,
      description: 'For professionals and small teams',
      features: [
        '10 connected accounts',
        'Unlimited scheduled posts',
        'Advanced analytics',
        'Priority support',
        'Team collaboration',
      ],
      limits: {
        accounts: 10,
        posts: -1,
        used: 5,
      },
      popular: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 99.99,
      description: 'For large organizations',
      features: [
        'Unlimited accounts',
        'Unlimited posts',
        'Custom analytics',
        '24/7 dedicated support',
        'Advanced team features',
        'API access',
      ],
      limits: {
        accounts: -1,
        posts: -1,
        used: 15,
      },
    },
  ];

  const mockInvoices = [
    {
      id: '1',
      amount: 29.99,
      currency: 'USD',
      date: '2025-09-11',
      status: 'paid' as const,
    },
    {
      id: '2',
      amount: 29.99,
      currency: 'USD',
      date: '2025-08-11',
      status: 'paid' as const,
    },
  ];

  const handleUpgrade = () => {
    const newSubscription = {
      id: Date.now().toString(),
      plan: selectedPlan,
      status: 'active' as const,
      startDate: new Date().toISOString(),
      autoRenew: true,
      features: plans.find((p) => p.id === selectedPlan)?.features || [],
      price: plans.find((p) => p.id === selectedPlan)?.price || 0,
      currency: 'USD',
    };
    setSubscription(newSubscription);
    navigation.navigate('Payment');
  };

  const renderPlanCard = (plan: typeof plans[0]) => {
    const isSelected = selectedPlan === plan.id;
    const isCurrentPlan = subscription?.plan === plan.id;

    return (
      <Card
        key={plan.id}
        style={[
          styles.planCard,
          isSelected && styles.selectedPlanCard,
          plan.popular && styles.popularPlanCard,
        ]}
        onPress={() => setSelectedPlan(plan.id as typeof selectedPlan)}
      >
        {plan.popular && (
          <View style={styles.popularBadge}>
            <Text style={styles.popularText}>MOST POPULAR</Text>
          </View>
        )}

        <Card.Content>
          <Text style={styles.planName}>{plan.name}</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>${plan.price}</Text>
            <Text style={styles.pricePeriod}>/month</Text>
          </View>
          <Text style={styles.planDescription}>{plan.description}</Text>

          {isCurrentPlan && (
            <View style={styles.currentBadge}>
              <MaterialCommunityIcons name="check-circle" size={16} color="#4CAF50" />
              <Text style={styles.currentText}>Current Plan</Text>
            </View>
          )}

          <Divider style={styles.divider} />

          <View style={styles.featuresList}>
            {plan.features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <MaterialCommunityIcons name="check" size={20} color="#8B78FF" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>

          {!isCurrentPlan && (
            <Button
              mode={isSelected ? 'contained' : 'outlined'}
              onPress={() => setSelectedPlan(plan.id as typeof selectedPlan)}
              buttonColor={isSelected ? '#8B78FF' : undefined}
              style={styles.selectButton}
            >
              {isSelected ? 'Selected' : 'Select Plan'}
            </Button>
          )}
        </Card.Content>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {subscription && (
          <Surface style={styles.currentPlanCard}>
            <Text style={styles.sectionTitle}>Current Subscription</Text>
            <View style={styles.currentPlanInfo}>
              <View>
                <Text style={styles.currentPlanName}>{subscription.plan.toUpperCase()}</Text>
                <Text style={styles.currentPlanPrice}>
                  ${subscription.price}/month
                </Text>
                <Text style={styles.renewalInfo}>
                  {subscription.autoRenew ? 'Auto-renews' : 'Expires'} on{' '}
                  {format(new Date(subscription.startDate), 'MMM d, yyyy')}
                </Text>
              </View>
              <MaterialCommunityIcons name="crown" size={40} color="#FFD700" />
            </View>

            <Text style={styles.usageTitle}>Usage This Month</Text>
            <View style={styles.usageMetric}>
              <View style={styles.usageHeader}>
                <Text style={styles.usageLabel}>Connected Accounts</Text>
                <Text style={styles.usageValue}>5 / 10</Text>
              </View>
              <ProgressBar progress={0.5} color="#8B78FF" style={styles.progressBar} />
            </View>

            <View style={styles.usageMetric}>
              <View style={styles.usageHeader}>
                <Text style={styles.usageLabel}>Scheduled Posts</Text>
                <Text style={styles.usageValue}>143 / Unlimited</Text>
              </View>
              <ProgressBar progress={0.3} color="#4CAF50" style={styles.progressBar} />
            </View>
          </Surface>
        )}

        <Text style={styles.sectionTitle}>Available Plans</Text>
        <View style={styles.plansGrid}>
          {plans.map(renderPlanCard)}
        </View>

        {subscription && subscription.plan !== selectedPlan && (
          <Button
            mode="contained"
            onPress={handleUpgrade}
            buttonColor="#8B78FF"
            style={styles.upgradeButton}
            contentStyle={styles.upgradeButtonContent}
            icon="arrow-up-circle"
          >
            Upgrade to {selectedPlan.charAt(0).toUpperCase() + selectedPlan.slice(1)}
          </Button>
        )}

        <Text style={styles.sectionTitle}>Billing History</Text>
        <Card style={styles.billingCard}>
          <Card.Content>
            {mockInvoices.map((invoice) => (
              <View key={invoice.id} style={styles.invoiceItem}>
                <View style={styles.invoiceLeft}>
                  <MaterialCommunityIcons name="receipt" size={24} color="#8B78FF" />
                  <View style={styles.invoiceInfo}>
                    <Text style={styles.invoiceDate}>
                      {format(new Date(invoice.date), 'MMM d, yyyy')}
                    </Text>
                    <Text style={styles.invoiceStatus}>{invoice.status.toUpperCase()}</Text>
                  </View>
                </View>
                <View style={styles.invoiceRight}>
                  <Text style={styles.invoiceAmount}>
                    ${invoice.amount.toFixed(2)}
                  </Text>
                  <Button mode="text" onPress={() => console.log('Download PDF')}>
                    Download
                  </Button>
                </View>
              </View>
            ))}
          </Card.Content>
        </Card>

        {subscription && (
          <Button
            mode="text"
            onPress={() => console.log('Cancel subscription')}
            textColor="#F44336"
            style={styles.cancelButton}
          >
            Cancel Subscription
          </Button>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6FF',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 10,
    color: '#333',
  },
  currentPlanCard: {
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 2,
  },
  currentPlanInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  currentPlanName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B78FF',
  },
  currentPlanPrice: {
    fontSize: 18,
    color: '#333',
    marginTop: 4,
  },
  renewalInfo: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  usageTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  usageMetric: {
    marginBottom: 15,
  },
  usageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  usageLabel: {
    fontSize: 14,
    color: '#666',
  },
  usageValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  plansGrid: {
    gap: 15,
    marginBottom: 20,
  },
  planCard: {
    borderRadius: 15,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedPlanCard: {
    borderColor: '#8B78FF',
  },
  popularPlanCard: {
    borderColor: '#FFD700',
  },
  popularBadge: {
    backgroundColor: '#FFD700',
    paddingVertical: 8,
    alignItems: 'center',
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
  },
  popularText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
  },
  planName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  price: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#8B78FF',
  },
  pricePeriod: {
    fontSize: 16,
    color: '#666',
    marginLeft: 4,
  },
  planDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  currentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  currentText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
    marginLeft: 4,
  },
  divider: {
    marginVertical: 15,
  },
  featuresList: {
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
  },
  selectButton: {
    borderRadius: 8,
  },
  upgradeButton: {
    borderRadius: 8,
    marginBottom: 20,
  },
  upgradeButtonContent: {
    paddingVertical: 8,
  },
  billingCard: {
    borderRadius: 15,
    marginBottom: 20,
  },
  invoiceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  invoiceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  invoiceInfo: {
    marginLeft: 12,
  },
  invoiceDate: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  invoiceStatus: {
    fontSize: 12,
    color: '#4CAF50',
    marginTop: 2,
  },
  invoiceRight: {
    alignItems: 'flex-end',
  },
  invoiceAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  cancelButton: {
    marginTop: 10,
  },
});

export default SubscriptionScreen;
