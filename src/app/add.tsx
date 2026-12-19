import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { usePlants } from '@/context/PlantsContext';

export default function AddPlantScreen() {
  const router = useRouter();
  const { addPlant } = usePlants();

  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [everyDays, setEveryDays] = useState('7');
  const [error, setError] = useState('');

  function handleSave() {
    if (name.trim() === '') {
      setError('Please enter a name for the plant.');
      return;
    }
    if (place.trim() === '') {
      setError('Please enter the place of the plant.');
      return;
    }
    const days = Number(everyDays);
    if (!Number.isInteger(days) || days < 1) {
      setError('Watering frequency must be a whole number of days (1 or more).');
      return;
    }

    addPlant({ name: name.trim(), place: place.trim(), everyDays: days });
    router.back();
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.container}
    >
      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Monstera"
      />

      <Text style={styles.label}>Place</Text>
      <TextInput
        style={styles.input}
        value={place}
        onChangeText={setPlace}
        placeholder="Bedroom window"
      />

      <Text style={styles.label}>Water every (days)</Text>
      <TextInput
        style={styles.input}
        value={everyDays}
        onChangeText={setEveryDays}
        keyboardType="number-pad"
      />

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save plant</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8 },
  label: { fontSize: 16, fontWeight: '600', marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#bbb', borderRadius: 8, padding: 12, fontSize: 16 },
  error: { color: '#c62828', marginTop: 8 },
  button: { backgroundColor: '#2e7d32', padding: 14, borderRadius: 8, marginTop: 16 },
  buttonText: { color: 'white', textAlign: 'center', fontSize: 16, fontWeight: '600' },
});
