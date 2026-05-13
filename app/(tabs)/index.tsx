import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SPOTS } from '@/data/spots';

const HEADER_RED = '#E53935';

const AREA_OPTIONS = ['Tokyo', 'Kanagawa', 'Osaka', 'Kyoto'] as const;

export default function SpotsScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [area, setArea] = useState<(typeof AREA_OPTIONS)[number]>('Tokyo');
  const [areaOpen, setAreaOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SPOTS;
    return SPOTS.filter(
      (s) =>
        s.spotName.toLowerCase().includes(q) || s.workTitle.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.headerSafe} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.logo}>ANIMAGE</Text>
        </View>
      </SafeAreaView>

      <View style={styles.body}>
        <View style={styles.searchRow}>
          <View style={styles.searchField}>
            <Ionicons name="search" size={18} color="#9ca3af" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search anime locations"
              placeholderTextColor="#6b7280"
              style={styles.searchInput}
              autoCorrect={false}
              autoCapitalize="none"
              returnKeyType="search"
            />
            <Pressable
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Use current location">
              <Ionicons name="navigate" size={20} color="#E53935" />
            </Pressable>
          </View>
        </View>

        <View style={styles.filterRow}>
          <Text style={styles.filterLabel}>Area</Text>
          <Pressable
            onPress={() => setAreaOpen(true)}
            style={styles.areaButton}
            accessibilityRole="button"
            accessibilityLabel="Select area">
            <Text style={styles.areaButtonText}>{area}</Text>
            <Ionicons name="chevron-down" size={18} color="#e5e7eb" />
          </Pressable>
        </View>

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.listSep} />}
          ListEmptyComponent={
            <Text style={styles.empty}>No spots match your search.</Text>
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() => router.push({ pathname: '/spot/[id]', params: { id: item.id } })}
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
              accessibilityRole="button"
              accessibilityLabel={`${item.spotName}, detail`}>
              <Image
                source={{ uri: item.imageUri }}
                style={styles.thumb}
                contentFit="cover"
                transition={200}
              />
              <View style={styles.cardMid}>
                <Text style={styles.spotName} numberOfLines={2}>
                  {item.spotName}
                </Text>
                <Text style={styles.inspired} numberOfLines={1}>
                  Inspired by &quot;{item.workTitle}&quot;
                </Text>
                <View style={styles.metaRow}>
                  <View style={styles.metaItem}>
                    <Ionicons name="train" size={14} color="#9ca3af" />
                    <Text style={styles.metaText}>{item.trainMinutes} min by train</Text>
                  </View>
                  <View style={[styles.metaItem, styles.metaLikes]}>
                    <Ionicons name="heart" size={14} color="#f87171" />
                    <Text style={styles.metaText}>{item.likesLabel}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.scoreBadge}>
                <Text style={styles.scoreText}>
                  {item.score.toFixed(1)}
                  <Text style={styles.scoreSlash}>/10</Text>
                </Text>
              </View>
            </Pressable>
          )}
        />
      </View>

      <Modal visible={areaOpen} transparent animationType="fade">
        <View style={styles.modalRoot}>
          <Pressable style={styles.modalDismiss} onPress={() => setAreaOpen(false)} />
          <View style={styles.modalCenter} pointerEvents="box-none">
            <View style={styles.modalSheet}>
              <Text style={styles.modalTitle}>Choose area</Text>
              {AREA_OPTIONS.map((opt) => (
                <Pressable
                  key={opt}
                  onPress={() => {
                    setArea(opt);
                    setAreaOpen(false);
                  }}
                  style={[styles.modalRow, opt === area && styles.modalRowActive]}>
                  <Text style={[styles.modalRowText, opt === area && styles.modalRowTextActive]}>
                    {opt}
                  </Text>
                  {opt === area ? <Ionicons name="checkmark" size={20} color="#E53935" /> : null}
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0c0c0f',
  },
  headerSafe: {
    backgroundColor: HEADER_RED,
  },
  header: {
    backgroundColor: HEADER_RED,
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 3,
  },
  body: {
    flex: 1,
    backgroundColor: '#0c0c0f',
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  searchRow: {
    marginBottom: 12,
  },
  searchField: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#16161c',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#27272f',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    color: '#f4f4f5',
    fontSize: 15,
    fontWeight: '500',
    padding: 0,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  filterLabel: {
    color: '#9ca3af',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  areaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#16161c',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2e2e36',
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  areaButtonText: {
    color: '#f9fafb',
    fontSize: 15,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 24,
  },
  listSep: {
    height: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'stretch',
    backgroundColor: '#141418',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#25252d',
    padding: 12,
    gap: 12,
  },
  cardPressed: {
    opacity: 0.92,
    borderColor: '#3f3f4a',
  },
  thumb: {
    width: 88,
    height: 88,
    borderRadius: 12,
    backgroundColor: '#1f1f26',
  },
  cardMid: {
    flex: 1,
    justifyContent: 'center',
    minWidth: 0,
    paddingRight: 4,
  },
  spotName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.2,
    lineHeight: 20,
    marginBottom: 4,
  },
  inspired: {
    color: '#9ca3af',
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'lowercase',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaLikes: {
    marginLeft: 0,
  },
  metaText: {
    color: '#a1a1aa',
    fontSize: 12,
    fontWeight: '600',
  },
  scoreBadge: {
    alignSelf: 'center',
    backgroundColor: HEADER_RED,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    justifyContent: 'center',
  },
  scoreText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  scoreSlash: {
    fontSize: 11,
    fontWeight: '700',
    opacity: 0.95,
  },
  empty: {
    color: '#71717a',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 15,
    fontWeight: '500',
  },
  modalRoot: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  modalDismiss: {
    ...StyleSheet.absoluteFillObject,
  },
  modalCenter: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalSheet: {
    backgroundColor: '#16161c',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#2e2e36',
    paddingVertical: 8,
  },
  modalTitle: {
    color: '#9ca3af',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  modalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  modalRowActive: {
    backgroundColor: '#1f1f28',
  },
  modalRowText: {
    color: '#e5e7eb',
    fontSize: 16,
    fontWeight: '600',
  },
  modalRowTextActive: {
    color: '#fff',
    fontWeight: '800',
  },
});
