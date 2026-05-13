import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BrowseScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.inner}>
        <Text style={styles.title}>Browse</Text>
        <Text style={styles.sub}>Discover series, regions, and curated collections.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0c0c0f' },
  inner: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { color: '#fff', fontSize: 28, fontWeight: '800', marginBottom: 8 },
  sub: { color: '#9ca3af', fontSize: 15, lineHeight: 22, fontWeight: '500' },
});
