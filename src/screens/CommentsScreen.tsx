import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { Text, Card, Avatar, IconButton, Chip, Menu, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useStore } from '../store/useStore';
import { format } from 'date-fns';

const CommentsScreen: React.FC = () => {
  const { comments, setComments } = useStore();
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [selectedComments, setSelectedComments] = useState<string[]>([]);
  const [menuVisible, setMenuVisible] = useState<string | null>(null);

  const platforms = ['all', 'Twitter', 'Instagram', 'Facebook', 'LinkedIn'];

  const filteredComments =
    selectedPlatform === 'all'
      ? comments
      : comments.filter((c) => c.platform === selectedPlatform);

  const getSentimentColor = (sentiment?: string) => {
    switch (sentiment) {
      case 'positive':
        return '#4CAF50';
      case 'negative':
        return '#F44336';
      default:
        return '#FFC107';
    }
  };

  const handleBulkAction = (action: string) => {
    console.log(`Bulk action: ${action} for ${selectedComments.length} comments`);
    setSelectedComments([]);
  };

  const toggleCommentSelection = (commentId: string) => {
    setSelectedComments((prev) =>
      prev.includes(commentId)
        ? prev.filter((id) => id !== commentId)
        : [...prev, commentId]
    );
  };

  const renderComment = ({ item }: { item: typeof comments[0] }) => {
    const isSelected = selectedComments.includes(item.id);

    return (
      <Card style={[styles.commentCard, isSelected && styles.selectedCard]}>
        <Card.Content>
          <View style={styles.commentHeader}>
            <View style={styles.commentHeaderLeft}>
              {selectedComments.length > 0 && (
                <IconButton
                  icon={isSelected ? 'checkbox-marked' : 'checkbox-blank-outline'}
                  size={24}
                  onPress={() => toggleCommentSelection(item.id)}
                />
              )}
              <Avatar.Text size={40} label={item.author[0]} />
              <View style={styles.authorInfo}>
                <Text style={styles.authorName}>{item.author}</Text>
                <Text style={styles.platform}>{item.platform}</Text>
              </View>
            </View>
            <View style={styles.commentHeaderRight}>
              <View
                style={[
                  styles.sentimentIndicator,
                  { backgroundColor: getSentimentColor(item.sentiment) },
                ]}
              />
              <Menu
                visible={menuVisible === item.id}
                onDismiss={() => setMenuVisible(null)}
                anchor={
                  <IconButton
                    icon="dots-vertical"
                    size={20}
                    onPress={() => setMenuVisible(item.id)}
                  />
                }
              >
                <Menu.Item onPress={() => {}} leadingIcon="check" title="Approve" />
                <Menu.Item onPress={() => {}} leadingIcon="eye-off" title="Hide" />
                <Divider />
                <Menu.Item onPress={() => {}} leadingIcon="delete" title="Delete" />
              </Menu>
            </View>
          </View>

          <Text style={styles.commentText}>{item.content}</Text>
          <Text style={styles.timestamp}>
            {format(new Date(item.timestamp), 'MMM d, yyyy • HH:mm')}
          </Text>

          <View style={styles.actions}>
            <IconButton icon="reply" size={20} onPress={() => console.log('Reply')} />
            <IconButton icon="thumb-up-outline" size={20} onPress={() => console.log('Like')} />
          </View>
        </Card.Content>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Comments</Text>
        <IconButton icon="filter-variant" size={24} onPress={() => console.log('Filter')} />
      </View>

      {selectedComments.length > 0 && (
        <View style={styles.bulkActionsBar}>
          <Text style={styles.selectedCount}>{selectedComments.length} selected</Text>
          <View style={styles.bulkButtons}>
            <IconButton
              icon="check-all"
              size={24}
              onPress={() => handleBulkAction('approve')}
            />
            <IconButton
              icon="eye-off"
              size={24}
              onPress={() => handleBulkAction('hide')}
            />
            <IconButton
              icon="delete"
              size={24}
              onPress={() => handleBulkAction('delete')}
            />
          </View>
        </View>
      )}

      <View style={styles.platformTabs}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {platforms.map((platform) => (
            <Chip
              key={platform}
              selected={selectedPlatform === platform}
              onPress={() => setSelectedPlatform(platform)}
              style={styles.platformTab}
              textStyle={styles.platformTabText}
            >
              {platform}
            </Chip>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredComments}
        renderItem={renderComment}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        onEndReachedThreshold={0.5}
        onEndReached={() => console.log('Load more')}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="comment-outline" size={80} color="#CCC" />
            <Text style={styles.emptyText}>No comments yet</Text>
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
  bulkActionsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#8B78FF',
  },
  selectedCount: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 16,
  },
  bulkButtons: {
    flexDirection: 'row',
  },
  platformTabs: {
    backgroundColor: '#FFF',
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  platformTab: {
    marginRight: 8,
  },
  platformTabText: {
    textTransform: 'capitalize',
  },
  listContent: {
    padding: 15,
  },
  commentCard: {
    marginBottom: 10,
    borderRadius: 10,
  },
  selectedCard: {
    borderColor: '#8B78FF',
    borderWidth: 2,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  commentHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  authorInfo: {
    marginLeft: 12,
  },
  authorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  platform: {
    fontSize: 12,
    color: '#8B78FF',
    marginTop: 2,
  },
  commentHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sentimentIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  commentText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
    lineHeight: 20,
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 8,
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

export default CommentsScreen;
