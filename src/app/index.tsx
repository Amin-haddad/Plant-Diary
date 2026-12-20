import { Link } from 'expo-router';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { usePlants } from '@/context/PlantsContext';

export default function MyPlantsScreen() {
  const { plants, loaded } = usePlants();

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
        <Text>Loading your plants...</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={plants}
      keyExtractor={(plant) => plant.id}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.list}
      ListEmptyComponent={<Text style={styles.empty}>No plants yet. Add your first one!</Text>}
      renderItem={({ item }) => (
        <Link href={`/plant/${item.id}`} style={styles.row}>
          {item.name} ({item.place})
        </Link>
      )}
      ListFooterComponent={
        <>
          <Link href="/add" style={styles.link}>Add a plant</Link>
          <Link href="/plant/1" style={styles.link}>Open a test plant</Link>
        </>
      }
    />
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  list: { flexGrow: 1, padding: 16, gap: 16 },
  empty: { textAlign: 'center', marginTop: 48, color: '#666' },
  row: { fontSize: 18 },
  link: { color: '#2e7d32', fontSize: 16, textAlign: 'center', marginTop: 8 },
});
