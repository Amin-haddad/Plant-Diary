import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function MyPlantsScreen() {
  return (
    <View style={styles.container}>
      <Text>No plants yet.</Text>
      <Link href="/add" style={styles.link}>Add a plant</Link>
      <Link href="/plant/1" style={styles.link}>Open a test plant</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  link: { color: '#2e7d32', fontSize: 16 },
});
