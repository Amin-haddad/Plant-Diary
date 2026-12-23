import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Plant } from '@/types';
import { needsWater } from '@/utils/water';

type PlantCardProps = {
  plant: Plant;
  onPress: () => void;
};

export default function PlantCard({ plant, onPress }: PlantCardProps) {
  const thirsty = needsWater(plant);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {plant.photoUri ? (
        <Image source={{ uri: plant.photoUri }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.noPhoto]}>
          <Text style={styles.noPhotoIcon}>🪴</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.name}>{plant.name}</Text>
        <Text style={styles.place}>{plant.place}</Text>
        {thirsty && <Text style={styles.needsWater}>💧 Needs water</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  photo: { width: 64, height: 64, borderRadius: 8 },
  noPhoto: { backgroundColor: '#e8f5e9', alignItems: 'center', justifyContent: 'center' },
  noPhotoIcon: { fontSize: 28 },
  info: { flex: 1, gap: 2 },
  name: { fontSize: 18, fontWeight: '600' },
  place: { fontSize: 14, color: '#666' },
  needsWater: { fontSize: 14, color: '#1565c0', fontWeight: '600', marginTop: 4 },
});
