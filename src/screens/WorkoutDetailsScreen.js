import { useState } from 'react';
import {
  Image,
  Text,
  View,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function WorkoutDetailsScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { workout } = route.params;
  const [completed, setCompleted] = useState(false);

  const toggleCompleted = () => setCompleted((prev) => !prev);

  return (
    <View style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.blob} />
          <Pressable
            hitSlop={10}
            style={[styles.backButton, { top: insets.top + 8 }]}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>{'\u2039'}</Text>
          </Pressable>
          <View style={styles.imageCircle}>
            <Image source={{ uri: workout.image }} style={styles.heroImage} />
          </View>
        </View>

        <View style={styles.contentCard}>
          <Text style={styles.subtitle}>{workout.tagline}</Text>
          <Text style={styles.title}>{workout.title}</Text>
          <View style={styles.tagsRow}>
            {workout.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionLabel}>Exercises</Text>
          {workout.exercises.map((exercise, index) => (
            <View key={exercise.id} style={styles.exerciseRow}>
              <View style={styles.exerciseIcon}>
                <Text style={styles.exerciseIconText}>{index + 1}</Text>
              </View>
              <Text style={styles.exerciseName}>{exercise.name}</Text>
              <Text style={styles.exerciseArrow}>{'\u203A'}</Text>
            </View>
          ))}
        </View>

        <Pressable
          style={[
            styles.button,
            completed ? styles.buttonCompleted : styles.buttonStart,
          ]}
          onPress={toggleCompleted}
        >
          <Text style={styles.buttonIcon}>{'\u25B6'}</Text>
          <Text style={styles.buttonText}>
            {completed ? 'Completed' : 'Start Workout'}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scroll: {
    paddingBottom: 32,
  },
  hero: {
    height: 280,
    backgroundColor: '#ff748a',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 70,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    top: 40,
    right: -48,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#ffb432',
    opacity: 0.85,
  },
  backButton: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#040415',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  backIcon: {
    fontSize: 30,
    lineHeight: 32,
    color: '#040415',
    fontWeight: '700',
  },
  imageCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#c4c4c4',
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: '#ffffff',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  contentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    marginHorizontal: 16,
    marginTop: -52,
    padding: 20,
    elevation: 2,
    shadowColor: '#040415',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  subtitle: {
    fontSize: 13,
    color: '#7f7f7f',
  },
  title: {
    marginTop: 6,
    fontSize: 26,
    fontWeight: '800',
    color: '#040415',
  },
  tagsRow: {
    flexDirection: 'row',
    marginTop: 14,
  },
  tag: {
    backgroundColor: '#ffffff',
    borderColor: '#d8d8d8',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginRight: 8,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#040415',
  },
  sectionLabel: {
    marginTop: 22,
    marginBottom: 6,
    fontSize: 13,
    color: '#7f7f7f',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e9edf7',
  },
  exerciseIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ff6079',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  exerciseIconText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
  },
  exerciseName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#040415',
  },
  exerciseArrow: {
    fontSize: 26,
    color: '#040415',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 20,
    paddingVertical: 16,
    borderRadius: 16,
  },
  buttonStart: {
    backgroundColor: '#040415',
  },
  buttonCompleted: {
    backgroundColor: '#2eb872',
  },
  buttonIcon: {
    fontSize: 12,
    color: '#ffffff',
    marginRight: 8,
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#ffffff',
  },
});