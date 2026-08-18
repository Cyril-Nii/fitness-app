import { useState } from 'react';
import { Image, Pressable, Text, View, StyleSheet } from 'react-native';

export default function WorkoutCard({
  title,
  duration,
  calories,
  image,
  onPress,
}) {
  const [favourite, setFavourite] = useState(false);

  const toggleFavourite = () => setFavourite((prev) => !prev);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.text}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.duration}>{duration} min</Text>
        </View>
        <View style={styles.meta}>
          <Text style={styles.calories}>{calories} kcal</Text>
          <Pressable
            hitSlop={10}
            onPress={toggleFavourite}
            style={styles.favourite}
          >
            <Text style={styles.favouriteIcon}>
              {favourite ? '\u2605' : '\u2606'}
            </Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#040415',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: '#ffe4e8',
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },
  text: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#040415',
  },
  duration: {
    marginTop: 4,
    fontSize: 13,
    color: '#7f7f7f',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calories: {
    fontSize: 13,
    fontWeight: '600',
    color: '#040415',
    marginRight: 12,
  },
  favourite: {
    width: 28,
    alignItems: 'center',
  },
  favouriteIcon: {
    fontSize: 22,
    color: 'gold',
  },
});
