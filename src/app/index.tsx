import { Link } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { usePlants } from '@/context/PlantsContext';

export default function MyPlantsScreen() {
  const { plants } = usePlants();

  return (
    <View style={styles.container}>
      <FlatList
        data={plants}
        keyExtractor={(plant) => plant.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No plants yet. Add your first one!</Text>}
        renderItem={({ item }) => (
          <Link href={`/plant/${item.id}`} style={styles.row}>
            {item.name} ({item.place})
          </Link>
        )}
      />
      <Link href="/add" style={styles.link}>Add a plant</Link>
      <Link href="/plant/1" style={styles.link}>Open a test plant</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 16 },
  list: { flexGrow: 1, gap: 12 },
  empty: { textAlign: 'center', marginTop: 48, color: '#666' },
  row: { fontSize: 18 },
  link: { color: '#2e7d32', fontSize: 16, textAlign: 'center' },
});
