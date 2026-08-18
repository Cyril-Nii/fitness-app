import { FlatList, Text, View, StyleSheet, SafeAreaView } from 'react-native';
import { workouts } from '../data/workouts';
import WorkoutCard from '../components/WorkoutCard';

export default function WorkoutListScreen({ navigation }) {
  const handlePress = (workout) => {
    navigation.navigate('WorkoutDetails', { workout });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Workouts</Text>
      </View>
      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <WorkoutCard
            title={item.title}
            duration={item.duration}
            calories={item.calories}
            image={item.image}
            onPress={() => handlePress(item)}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#040415',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#7f7f7f',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
});
