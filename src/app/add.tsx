import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { usePlants } from '@/context/PlantsContext';
import { keepPhoto } from '@/utils/photos';

export default function AddPlantScreen() {
  const router = useRouter();
  const { addPlant } = usePlants();

  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [everyDays, setEveryDays] = useState('7');
  const [photoUri, setPhotoUri] = useState<string | undefined>();
  const [photoMessage, setPhotoMessage] = useState('');
  const [error, setError] = useState('');

  async function takePhoto() {
    setPhotoMessage('');
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      // The user refused: show a message, the app keeps working without a photo
      setPhotoMessage('Camera access was refused. You can allow it in Settings, or choose a photo from the gallery.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ allowsEditing: true, quality: 0.5 });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  }

  async function choosePhoto() {
    setPhotoMessage('');
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.5,
    });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  }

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

    // Save a lasting copy of the photo, not the temporary file
    const savedPhotoUri = photoUri ? keepPhoto(photoUri) : undefined;
    addPlant({ name: name.trim(), place: place.trim(), everyDays: days, photoUri: savedPhotoUri });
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

      <Text style={styles.label}>Photo</Text>
      {photoUri && <Image source={{ uri: photoUri }} style={styles.photo} />}
      <View style={styles.row}>
        <Pressable style={styles.secondary} onPress={takePhoto}>
          <Text>📷 Take photo</Text>
        </Pressable>
        <Pressable style={styles.secondary} onPress={choosePhoto}>
          <Text>🖼 Gallery</Text>
        </Pressable>
      </View>
      {photoMessage !== '' && <Text style={styles.error}>{photoMessage}</Text>}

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
  photo: { width: '100%', height: 220, borderRadius: 12 },
  row: { flexDirection: 'row', gap: 10 },
  secondary: { flex: 1, alignItems: 'center', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#bbb' },
  error: { color: '#c62828', marginTop: 8 },
  button: { backgroundColor: '#2e7d32', padding: 14, borderRadius: 8, marginTop: 16 },
  buttonText: { color: 'white', textAlign: 'center', fontSize: 16, fontWeight: '600' },
});
