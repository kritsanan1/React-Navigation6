import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Button, TextInput, RadioButton, Surface } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useStore } from '../store/useStore';

const PaymentScreen: React.FC = () => {
  const { paymentMethods, addPaymentMethod } = useStore();
  const [selectedMethod, setSelectedMethod] = useState<string>('new');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [saveCard, setSaveCard] = useState(true);
  const [processing, setProcessing] = useState(false);

  const handlePayment = async () => {
    setProcessing(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (saveCard && selectedMethod === 'new') {
      const newMethod = {
        id: Date.now().toString(),
        type: 'card' as const,
        last4: cardNumber.slice(-4),
        brand: 'Visa',
        expiryMonth: parseInt(expiryDate.split('/')[0]),
        expiryYear: parseInt('20' + expiryDate.split('/')[1]),
        isDefault: paymentMethods.length === 0,
      };
      addPaymentMethod(newMethod);
    }

    setProcessing(false);
    console.log('Payment processed successfully');
  };

  const formatCardNumber = (text: string) => {
    const cleaned = text.replace(/\s/g, '');
    const chunks = cleaned.match(/.{1,4}/g) || [];
    return chunks.join(' ').substr(0, 19);
  };

  const formatExpiryDate = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substr(0, 2) + '/' + cleaned.substr(2, 2);
    }
    return cleaned;
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Surface style={styles.amountCard}>
          <Text style={styles.amountLabel}>Amount to Pay</Text>
          <Text style={styles.amountValue}>$29.99</Text>
          <Text style={styles.amountDescription}>Monthly Pro Subscription</Text>
        </Surface>

        <Text style={styles.sectionTitle}>Payment Method</Text>

        {paymentMethods.length > 0 && (
          <Card style={styles.savedMethodsCard}>
            <Card.Content>
              <Text style={styles.cardTitle}>Saved Payment Methods</Text>
              <RadioButton.Group
                onValueChange={setSelectedMethod}
                value={selectedMethod}
              >
                {paymentMethods.map((method) => (
                  <View key={method.id} style={styles.savedMethod}>
                    <RadioButton.Item
                      label={`${method.brand} •••• ${method.last4}`}
                      value={method.id}
                      position="leading"
                    />
                    {method.isDefault && (
                      <Text style={styles.defaultBadge}>Default</Text>
                    )}
                  </View>
                ))}
                <RadioButton.Item
                  label="Add new card"
                  value="new"
                  position="leading"
                />
              </RadioButton.Group>
            </Card.Content>
          </Card>
        )}

        {selectedMethod === 'new' && (
          <Card style={styles.cardDetailsCard}>
            <Card.Content>
              <Text style={styles.cardTitle}>Card Details</Text>

              <TextInput
                label="Card Number"
                value={cardNumber}
                onChangeText={(text) => setCardNumber(formatCardNumber(text))}
                keyboardType="numeric"
                maxLength={19}
                mode="outlined"
                left={<TextInput.Icon icon="credit-card" />}
                style={styles.input}
              />

              <View style={styles.row}>
                <TextInput
                  label="Expiry Date"
                  value={expiryDate}
                  onChangeText={(text) => setExpiryDate(formatExpiryDate(text))}
                  placeholder="MM/YY"
                  keyboardType="numeric"
                  maxLength={5}
                  mode="outlined"
                  style={[styles.input, styles.halfInput]}
                />

                <TextInput
                  label="CVV"
                  value={cvv}
                  onChangeText={setCvv}
                  keyboardType="numeric"
                  maxLength={3}
                  mode="outlined"
                  secureTextEntry
                  style={[styles.input, styles.halfInput]}
                />
              </View>

              <TextInput
                label="Cardholder Name"
                value={cardholderName}
                onChangeText={setCardholderName}
                mode="outlined"
                autoCapitalize="words"
                style={styles.input}
              />

              <View style={styles.checkboxContainer}>
                <RadioButton.Item
                  label="Save card for future use"
                  value="save"
                  status={saveCard ? 'checked' : 'unchecked'}
                  onPress={() => setSaveCard(!saveCard)}
                  position="leading"
                />
              </View>
            </Card.Content>
          </Card>
        )}

        <View style={styles.alternativePayments}>
          <Text style={styles.orText}>Or pay with</Text>
          <View style={styles.altButtonsRow}>
            <Button
              mode="outlined"
              onPress={() => console.log('Apple Pay')}
              icon={() => <MaterialCommunityIcons name="apple" size={20} />}
              style={styles.altButton}
            >
              Apple Pay
            </Button>
            <Button
              mode="outlined"
              onPress={() => console.log('Google Pay')}
              icon={() => <MaterialCommunityIcons name="google" size={20} />}
              style={styles.altButton}
            >
              Google Pay
            </Button>
          </View>
        </View>

        <Surface style={styles.securityNotice}>
          <MaterialCommunityIcons name="shield-check" size={24} color="#4CAF50" />
          <Text style={styles.securityText}>
            Your payment information is encrypted and secure. We comply with PCI DSS standards.
          </Text>
        </Surface>

        <Button
          mode="contained"
          onPress={handlePayment}
          loading={processing}
          disabled={processing || (selectedMethod === 'new' && (!cardNumber || !expiryDate || !cvv || !cardholderName))}
          buttonColor="#8B78FF"
          style={styles.payButton}
          contentStyle={styles.payButtonContent}
        >
          {processing ? 'Processing...' : 'Pay $29.99'}
        </Button>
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
  amountCard: {
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 2,
  },
  amountLabel: {
    fontSize: 14,
    color: '#666',
  },
  amountValue: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#8B78FF',
    marginVertical: 8,
  },
  amountDescription: {
    fontSize: 16,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  savedMethodsCard: {
    marginBottom: 15,
    borderRadius: 10,
  },
  savedMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  defaultBadge: {
    fontSize: 12,
    color: '#8B78FF',
    fontWeight: '600',
    backgroundColor: '#F3F0FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 15,
  },
  cardDetailsCard: {
    marginBottom: 20,
    borderRadius: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  input: {
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  halfInput: {
    flex: 1,
  },
  checkboxContainer: {
    marginTop: 10,
  },
  alternativePayments: {
    marginVertical: 20,
  },
  orText: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 15,
  },
  altButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  altButton: {
    flex: 1,
    borderRadius: 8,
  },
  securityNotice: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 1,
  },
  securityText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
  payButton: {
    borderRadius: 8,
  },
  payButtonContent: {
    paddingVertical: 8,
  },
});

export default PaymentScreen;
