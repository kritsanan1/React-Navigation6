import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Text, Chip, Card, SegmentedButtons, IconButton } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useStore } from '../store/useStore';
import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';

const CreatePostScreen: React.FC = () => {
  const navigation = useNavigation();
  const { addPost } = useStore();
  const [content, setContent] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [media, setMedia] = useState<string[]>([]);
  const [scheduleDate, setScheduleDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [postType, setPostType] = useState<'now' | 'schedule'>('now');

  const platforms = ['Twitter', 'Facebook', 'Instagram', 'LinkedIn', 'TikTok'];

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]
    );
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled && result.assets) {
      setMedia((prev) => [...prev, ...result.assets.map((asset) => asset.uri)]);
    }
  };

  const getCharacterLimit = () => {
    if (selectedPlatforms.includes('Twitter')) return 280;
    if (selectedPlatforms.includes('Instagram')) return 2200;
    return 63206;
  };

  const handlePost = () => {
    if (content.trim() && selectedPlatforms.length > 0) {
      const newPost = {
        id: Date.now().toString(),
        content,
        platforms: selectedPlatforms,
        mediaUrls: media,
        scheduledDate: scheduleDate?.toISOString(),
        status: (postType === 'now' ? 'published' : 'scheduled') as 'published' | 'scheduled',
      };

      addPost(newPost);
      navigation.goBack();
    }
  };

  const characterLimit = getCharacterLimit();
  const remainingChars = characterLimit - content.length;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.stepTitle}>Select Platforms</Text>
        <View style={styles.platformsContainer}>
          {platforms.map((platform) => (
            <Chip
              key={platform}
              selected={selectedPlatforms.includes(platform)}
              onPress={() => togglePlatform(platform)}
              style={styles.platformChip}
              selectedColor="#8B78FF"
            >
              {platform}
            </Chip>
          ))}
        </View>

        <Text style={styles.stepTitle}>Write Your Post</Text>
        <Card style={styles.textAreaCard}>
          <Card.Content>
            <TextInput
              placeholder="What's on your mind?"
              value={content}
              onChangeText={setContent}
              multiline
              numberOfLines={6}
              mode="flat"
              style={styles.textArea}
            />
            <View style={styles.characterCount}>
              <Text
                style={[
                  styles.countText,
                  remainingChars < 0 && styles.countExceeded,
                ]}
              >
                {remainingChars} characters remaining
              </Text>
            </View>
          </Card.Content>
        </Card>

        <View style={styles.mediaSection}>
          <Button
            mode="outlined"
            onPress={pickImage}
            icon="image-plus"
            style={styles.mediaButton}
          >
            Add Photos/Videos
          </Button>

          {media.length > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.mediaPreview}>
              {media.map((uri, index) => (
                <View key={index} style={styles.mediaItem}>
                  <Image source={{ uri }} style={styles.thumbnail} />
                  <IconButton
                    icon="close-circle"
                    size={24}
                    iconColor="#FFF"
                    style={styles.removeMedia}
                    onPress={() => setMedia((prev) => prev.filter((_, i) => i !== index))}
                  />
                </View>
              ))}
            </ScrollView>
          )}
        </View>

        <Text style={styles.stepTitle}>Posting Schedule</Text>
        <SegmentedButtons
          value={postType}
          onValueChange={(value) => setPostType(value as typeof postType)}
          buttons={[
            { value: 'now', label: 'Post Now', icon: 'send' },
            { value: 'schedule', label: 'Schedule', icon: 'calendar-clock' },
          ]}
          style={styles.scheduleToggle}
        />

        {postType === 'schedule' && (
          <View style={styles.datePickerContainer}>
            <Button
              mode="outlined"
              onPress={() => setShowDatePicker(true)}
              icon="calendar"
              style={styles.dateButton}
            >
              {scheduleDate
                ? format(scheduleDate, 'MMM d, yyyy HH:mm')
                : 'Select Date & Time'}
            </Button>

            {showDatePicker && (
              <DateTimePicker
                value={scheduleDate || new Date()}
                mode="datetime"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowDatePicker(false);
                  if (selectedDate) {
                    setScheduleDate(selectedDate);
                  }
                }}
              />
            )}
          </View>
        )}

        <Button
          mode="contained"
          onPress={handlePost}
          disabled={!content.trim() || selectedPlatforms.length === 0 || remainingChars < 0}
          style={styles.submitButton}
          buttonColor="#8B78FF"
          icon={postType === 'now' ? 'send' : 'calendar-check'}
        >
          {postType === 'now' ? 'Post Now' : 'Schedule Post'}
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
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
  stepTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    marginTop: 10,
    color: '#333',
  },
  platformsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  platformChip: {
    minWidth: 100,
  },
  textAreaCard: {
    marginBottom: 20,
    borderRadius: 10,
  },
  textArea: {
    backgroundColor: 'transparent',
    minHeight: 150,
  },
  characterCount: {
    alignItems: 'flex-end',
    marginTop: 10,
  },
  countText: {
    fontSize: 12,
    color: '#666',
  },
  countExceeded: {
    color: '#F44336',
    fontWeight: '600',
  },
  mediaSection: {
    marginBottom: 20,
  },
  mediaButton: {
    borderRadius: 8,
  },
  mediaPreview: {
    marginTop: 15,
  },
  mediaItem: {
    marginRight: 10,
    position: 'relative',
  },
  thumbnail: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  removeMedia: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: '#F44336',
  },
  scheduleToggle: {
    marginBottom: 15,
  },
  datePickerContainer: {
    marginBottom: 20,
  },
  dateButton: {
    borderRadius: 8,
  },
  submitButton: {
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 10,
  },
});

export default CreatePostScreen;
