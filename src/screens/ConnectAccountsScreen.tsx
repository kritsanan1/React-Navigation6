import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Button, Surface, Portal, Modal, IconButton } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useStore } from '../store/useStore';

interface Platform {
  id: string;
  name: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
  description: string;
}

const ConnectAccountsScreen: React.FC = () => {
  const { socialAccounts, addSocialAccount, removeSocialAccount } = useStore();
  const [showDisconnectModal, setShowDisconnectModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);

  const platforms: Platform[] = [
    {
      id: 'facebook',
      name: 'Facebook',
      icon: 'facebook',
      color: '#1877F2',
      description: 'Connect your Facebook Pages and Groups',
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: 'twitter',
      color: '#1DA1F2',
      description: 'Manage your Twitter account and engage with followers',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      icon: 'instagram',
      color: '#E4405F',
      description: 'Share photos and stories to Instagram',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: 'linkedin',
      color: '#0A66C2',
      description: 'Professional networking and content sharing',
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      icon: 'music-note',
      color: '#000000',
      description: 'Create and share short-form videos',
    },
  ];

  const isConnected = (platformId: string) => {
    return socialAccounts.some((acc) => acc.platform === platformId);
  };

  const getConnectedAccount = (platformId: string) => {
    return socialAccounts.find((acc) => acc.platform === platformId);
  };

  const handleConnect = (platformId: string) => {
    const mockAccount = {
      id: Date.now().toString(),
      platform: platformId as any,
      username: `user_${platformId}`,
      profileImage: 'https://i.pravatar.cc/150',
      isConnected: true,
      accessToken: 'mock_token',
      followers: Math.floor(Math.random() * 10000) + 1000,
      connectionHealth: 'healthy' as const,
    };

    addSocialAccount(mockAccount);
  };

  const handleDisconnect = () => {
    if (selectedAccount) {
      removeSocialAccount(selectedAccount);
      setShowDisconnectModal(false);
      setSelectedAccount(null);
    }
  };

  const renderPlatformCard = (platform: Platform) => {
    const connected = isConnected(platform.id);
    const account = getConnectedAccount(platform.id);

    return (
      <Card key={platform.id} style={styles.platformCard}>
        <Card.Content>
          <View style={styles.cardHeader}>
            <View style={styles.platformInfo}>
              <MaterialCommunityIcons
                name={platform.icon}
                size={40}
                color={platform.color}
              />
              <View style={styles.platformText}>
                <Text style={styles.platformName}>{platform.name}</Text>
                <Text style={styles.platformDescription}>{platform.description}</Text>
                {connected && account && (
                  <View style={styles.accountInfo}>
                    <Text style={styles.username}>@{account.username}</Text>
                    <View style={styles.healthIndicator}>
                      <View
                        style={[
                          styles.healthDot,
                          {
                            backgroundColor:
                              account.connectionHealth === 'healthy'
                                ? '#4CAF50'
                                : account.connectionHealth === 'warning'
                                ? '#FFC107'
                                : '#F44336',
                          },
                        ]}
                      />
                      <Text style={styles.healthText}>{account.connectionHealth}</Text>
                    </View>
                  </View>
                )}
              </View>
            </View>
          </View>

          {connected ? (
            <View style={styles.connectedActions}>
              <Button
                mode="outlined"
                onPress={() => console.log('Refresh token')}
                icon="refresh"
                style={styles.actionButton}
              >
                Refresh
              </Button>
              <Button
                mode="contained"
                onPress={() => {
                  setSelectedAccount(account?.id || null);
                  setShowDisconnectModal(true);
                }}
                buttonColor="#F44336"
                icon="link-off"
                style={styles.actionButton}
              >
                Disconnect
              </Button>
            </View>
          ) : (
            <Button
              mode="contained"
              onPress={() => handleConnect(platform.id)}
              buttonColor={platform.color}
              icon="link"
              style={styles.connectButton}
            >
              Connect {platform.name}
            </Button>
          )}

          {connected && (
            <View style={styles.permissionsInfo}>
              <Text style={styles.permissionsTitle}>Permissions:</Text>
              <View style={styles.permissionsList}>
                <Text style={styles.permissionItem}>• Read and write posts</Text>
                <Text style={styles.permissionItem}>• Read messages</Text>
                <Text style={styles.permissionItem}>• Access analytics</Text>
              </View>
            </View>
          )}
        </Card.Content>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Surface style={styles.headerCard}>
          <MaterialCommunityIcons name="link-variant" size={40} color="#8B78FF" />
          <Text style={styles.headerTitle}>Connect Your Accounts</Text>
          <Text style={styles.headerSubtitle}>
            Manage all your social media platforms in one place
          </Text>
        </Surface>

        {platforms.map(renderPlatformCard)}
      </ScrollView>

      <Portal>
        <Modal
          visible={showDisconnectModal}
          onDismiss={() => setShowDisconnectModal(false)}
          contentContainerStyle={styles.modalContent}
        >
          <MaterialCommunityIcons name="alert-circle" size={60} color="#F44336" />
          <Text style={styles.modalTitle}>Disconnect Account?</Text>
          <Text style={styles.modalMessage}>
            Are you sure you want to disconnect this account? You'll lose access to its data and
            won't be able to post to this platform.
          </Text>
          <View style={styles.modalActions}>
            <Button
              mode="outlined"
              onPress={() => setShowDisconnectModal(false)}
              style={styles.modalButton}
            >
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handleDisconnect}
              buttonColor="#F44336"
              style={styles.modalButton}
            >
              Disconnect
            </Button>
          </View>
        </Modal>
      </Portal>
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
  headerCard: {
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 15,
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
  platformCard: {
    marginBottom: 15,
    borderRadius: 10,
  },
  cardHeader: {
    marginBottom: 15,
  },
  platformInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  platformText: {
    marginLeft: 15,
    flex: 1,
  },
  platformName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  platformDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  accountInfo: {
    marginTop: 8,
  },
  username: {
    fontSize: 14,
    color: '#8B78FF',
    fontWeight: '600',
  },
  healthIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  healthDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  healthText: {
    fontSize: 12,
    color: '#666',
    textTransform: 'capitalize',
  },
  connectedActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    borderRadius: 8,
  },
  connectButton: {
    borderRadius: 8,
  },
  permissionsInfo: {
    marginTop: 15,
    padding: 12,
    backgroundColor: '#F8F6FF',
    borderRadius: 8,
  },
  permissionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  permissionsList: {
    gap: 4,
  },
  permissionItem: {
    fontSize: 12,
    color: '#666',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 30,
    margin: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 10,
    color: '#333',
  },
  modalMessage: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  modalButton: {
    flex: 1,
    borderRadius: 8,
  },
});

export default ConnectAccountsScreen;
