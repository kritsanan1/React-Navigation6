import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Searchbar, List, Avatar, Badge, Text, Surface } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useStore } from '../store/useStore';
import { format } from 'date-fns';

const MessagesScreen: React.FC = () => {
  const { messages, setMessages } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMessages, setFilteredMessages] = useState(messages);

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (searchQuery) {
      setFilteredMessages(
        messages.filter(
          (msg) =>
            msg.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
            msg.sender.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setFilteredMessages(messages);
    }
  }, [searchQuery, messages]);

  const loadMessages = () => {
    const mockMessages = [
      {
        id: '1',
        platform: 'Twitter',
        sender: 'John Doe',
        senderAvatar: 'https://i.pravatar.cc/150?img=1',
        content: 'Great post! Can you share more details?',
        timestamp: new Date().toISOString(),
        isRead: false,
        conversationId: 'conv1',
      },
      {
        id: '2',
        platform: 'Instagram',
        sender: 'Jane Smith',
        content: 'Love your content! Keep it up!',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        isRead: true,
        conversationId: 'conv2',
      },
      {
        id: '3',
        platform: 'Facebook',
        sender: 'Mike Johnson',
        content: 'Is this product still available?',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        isRead: false,
        conversationId: 'conv3',
      },
    ];
    setMessages(mockMessages);
  };

  const renderMessage = ({ item }: { item: typeof messages[0] }) => {
    const unreadCount = !item.isRead ? 1 : 0;

    return (
      <TouchableOpacity>
        <Surface style={[styles.messageItem, !item.isRead && styles.unreadMessage]}>
          <Avatar.Text size={50} label={item.sender[0]} />
          <View style={styles.messageContent}>
            <View style={styles.messageHeader}>
              <Text style={styles.senderName}>{item.sender}</Text>
              <Text style={styles.messageTime}>
                {format(new Date(item.timestamp), 'HH:mm')}
              </Text>
            </View>
            <Text style={styles.platform}>{item.platform}</Text>
            <Text numberOfLines={2} style={styles.messageText}>
              {item.content}
            </Text>
          </View>
          {unreadCount > 0 && (
            <Badge size={24} style={styles.badge}>
              {unreadCount}
            </Badge>
          )}
        </Surface>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton}>
            <MaterialCommunityIcons name="filter-variant" size={24} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      <Searchbar
        placeholder="Search messages"
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
      />

      <FlatList
        data={filteredMessages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="message-text-outline" size={80} color="#CCC" />
            <Text style={styles.emptyText}>No messages yet</Text>
          </View>
        }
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
  headerActions: {
    flexDirection: 'row',
    gap: 10,
  },
  iconButton: {
    padding: 8,
  },
  searchBar: {
    margin: 15,
    elevation: 2,
  },
  listContent: {
    paddingHorizontal: 15,
  },
  messageItem: {
    flexDirection: 'row',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 1,
  },
  unreadMessage: {
    backgroundColor: '#F3F0FF',
  },
  messageContent: {
    flex: 1,
    marginLeft: 15,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  senderName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  messageTime: {
    fontSize: 12,
    color: '#999',
  },
  platform: {
    fontSize: 12,
    color: '#8B78FF',
    marginBottom: 6,
  },
  messageText: {
    fontSize: 14,
    color: '#666',
  },
  badge: {
    backgroundColor: '#8B78FF',
    alignSelf: 'flex-start',
    marginTop: 5,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    marginTop: 20,
    fontSize: 16,
    color: '#999',
  },
});

export default MessagesScreen;
