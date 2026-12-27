import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Image, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { usePlants } from '@/context/PlantsContext';
import { useNow } from '@/hooks/useNow';
import { needsWater } from '@/utils/water';

export default function PlantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { plants, waterPlant, removePlant } = usePlants();
  const now = useNow();

  const plant = plants.find((p) => p.id === id);

  if (!plant) {
    return (
      <View style={styles.notFound}>
        <Text>This plant does not exist anymore.</Text>
      </View>
    );
  }

  const thirsty = needsWater(plant, now);
  const lastWateredText = new Date(plant.lastWatered).toLocaleDateString();

  async function handleShare() {
    if (!plant) return;
    await Share.share({
      message: `🪴 ${plant.name} (${plant.place}) — watered every ${plant.everyDays} days, last watered on ${lastWateredText}.`,
    });
  }

  function handleRemove() {
    if (!plant) return;
    Alert.alert('Remove plant', `Do you really want to remove "${plant.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          removePlant(plant.id);
          router.back();
        },
      },
    ]);
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: plant.name }} />

      {plant.photoUri ? (
        <Image source={{ uri: plant.photoUri }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.noPhoto]}>
          <Text style={styles.noPhotoIcon}>🪴</Text>
        </View>
      )}

      <Text style={styles.name}>{plant.name}</Text>
      <Text style={styles.detail}>📍 {plant.place}</Text>
      <Text style={styles.detail}>🔁 Water every {plant.everyDays} day(s)</Text>
      <Text style={styles.detail}>🗓 Last watered: {lastWateredText}</Text>
      {thirsty && <Text style={styles.needsWater}>💧 Needs water</Text>}

      <Pressable style={styles.button} onPress={() => waterPlant(plant.id)}>
        <Text style={styles.buttonText}>Watered today</Text>
      </Pressable>

      <Pressable style={styles.secondary} onPress={handleShare}>
        <Text style={styles.secondaryText}>Share</Text>
      </Pressable>

      <Pressable style={[styles.secondary, styles.danger]} onPress={handleRemove}>
        <Text style={styles.dangerText}>Remove</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 10 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  photo: { width: '100%', height: 260, borderRadius: 12 },
  noPhoto: { backgroundColor: '#e8f5e9', alignItems: 'center', justifyContent: 'center' },
  noPhotoIcon: { fontSize: 64 },
  name: { fontSize: 24, fontWeight: '700', marginTop: 8 },
  detail: { fontSize: 16, color: '#444' },
  needsWater: { fontSize: 16, color: '#1565c0', fontWeight: '600' },
  button: { backgroundColor: '#2e7d32', padding: 14, borderRadius: 8, marginTop: 12 },
  buttonText: { color: 'white', textAlign: 'center', fontSize: 16, fontWeight: '600' },
  secondary: { padding: 14, borderRadius: 8, borderWidth: 1, borderColor: '#bbb' },
  secondaryText: { textAlign: 'center', fontSize: 16 },
  danger: { borderColor: '#c62828' },
  dangerText: { textAlign: 'center', fontSize: 16, color: '#c62828', fontWeight: '600' },
});
