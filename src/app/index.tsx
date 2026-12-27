import { Link, useRouter } from 'expo-router';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import PlantCard from '@/components/PlantCard';
import { usePlants } from '@/context/PlantsContext';
import { useNow } from '@/hooks/useNow';
import { needsWater } from '@/utils/water';

export default function MyPlantsScreen() {
  const router = useRouter();
  const { plants, loaded } = usePlants();
  const now = useNow();

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
        <Text>Loading your plants...</Text>
      </View>
    );
  }

  // Bonus: plants that need water come first.
  // [...plants] makes a copy, because sort() would change the original array.
  const sortedPlants = [...plants].sort(
    (a, b) => Number(needsWater(b, now)) - Number(needsWater(a, now)),
  );

  return (
    <FlatList
      data={sortedPlants}
      keyExtractor={(plant) => plant.id}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.list}
      ListEmptyComponent={<Text style={styles.empty}>No plants yet. Add your first one!</Text>}
      renderItem={({ item }) => (
        <PlantCard
          plant={item}
          thirsty={needsWater(item, now)}
          onPress={() => router.push(`/plant/${item.id}`)}
        />
      )}
      ListFooterComponent={
        <Link href="/add" style={styles.link}>+ Add a plant</Link>
      }
    />
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  list: { flexGrow: 1, padding: 16, gap: 12 },
  empty: { textAlign: 'center', marginTop: 48, color: '#666' },
  link: { color: '#2e7d32', fontSize: 16, fontWeight: '600', textAlign: 'center', marginTop: 8 },
});
