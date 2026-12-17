import { StyleSheet, Text, View } from 'react-native';

export default function AddPlantScreen() {
  return (
    <View style={styles.container}>
      <Text>The form will be here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
