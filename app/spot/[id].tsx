import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getSpotById, type SpotDetail } from '@/data/spots';

const BRAND_RED = '#E53935';
const BG = '#0c0c0f';
const CARD = '#141418';
const BORDER = '#25252d';

function StarRow({ rating }: { rating: number }) {
  return (
    <View style={styles.starRow}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name={i <= rating ? 'star' : 'star-outline'}
          size={14}
          color={i <= rating ? '#fbbf24' : '#52525b'}
        />
      ))}
    </View>
  );
}

function MetricCard({
  label,
  sublabel,
  value,
}: {
  label: string;
  sublabel: string;
  value: number;
}) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricSub}>{sublabel}</Text>
      <Text style={styles.metricValue}>
        {value.toFixed(1)}
        <Text style={styles.metricMax}>/10</Text>
      </Text>
    </View>
  );
}

export default function SpotDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const spot: SpotDetail | undefined = typeof id === 'string' ? getSpotById(id) : undefined;

  if (!spot) {
    return (
      <View style={[styles.root, styles.missing]}>
        <SafeAreaView edges={['top']} style={styles.missingBar}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backFab}
            accessibilityRole="button"
            accessibilityLabel="Go back">
            <Ionicons name="chevron-back" size={26} color="#fff" />
          </Pressable>
        </SafeAreaView>
        <Text style={styles.missingText}>Spot not found.</Text>
      </View>
    );
  }

  const metrics: { label: string; sublabel: string; key: keyof SpotDetail['ratings'] }[] = [
    { label: 'Photo Score', sublabel: '写真映え', key: 'photoScore' },
    { label: 'Accessibility', sublabel: '行きやすさ', key: 'accessibility' },
    { label: 'Accuracy', sublabel: '再現度', key: 'accuracy' },
    { label: 'Crowd Level', sublabel: '混雑度', key: 'crowdLevel' },
  ];

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false} bounces>
        <View style={styles.heroWrap}>
          <Image
            source={{ uri: spot.heroUri }}
            style={styles.hero}
            contentFit="cover"
            transition={300}
          />
          <View style={styles.heroScrim} />
          <SafeAreaView edges={['top']} style={styles.heroBar}>
            <Pressable
              onPress={() => router.back()}
              style={styles.backFab}
              accessibilityRole="button"
              accessibilityLabel="Go back">
              <Ionicons name="chevron-back" size={26} color="#fff" />
            </Pressable>
          </SafeAreaView>
        </View>

        <View style={styles.content}>
          <Text style={styles.spotTitle}>{spot.spotName}</Text>
          <Text style={styles.workTitle}>{spot.workTitle}</Text>

          <View style={styles.scoreBlock}>
            <Text style={styles.scoreHuge}>
              {spot.score.toFixed(1)}
              <Text style={styles.scoreHugeSlash}>/10</Text>
            </Text>
            <Text style={styles.scoreCaption}>Overall pilgrimage score</Text>
          </View>

          <Text style={styles.sectionHeading}>Ratings</Text>
          <View style={styles.metricGrid}>
            {metrics.map((m) => (
              <MetricCard
                key={m.key}
                label={m.label}
                sublabel={m.sublabel}
                value={spot.ratings[m.key]}
              />
            ))}
          </View>

          <View style={styles.blockCard}>
            <View style={styles.blockHead}>
              <Ionicons name="sunny-outline" size={20} color={BRAND_RED} />
              <Text style={styles.blockTitle}>Best time to visit</Text>
            </View>
            <Text style={styles.blockLead}>{spot.bestTime.title}</Text>
            <Text style={styles.blockBody}>{spot.bestTime.detail}</Text>
          </View>

          <View style={styles.blockCard}>
            <View style={styles.blockHead}>
              <Ionicons name="train-outline" size={20} color={BRAND_RED} />
              <Text style={styles.blockTitle}>How to get there</Text>
            </View>
            <Text style={styles.blockBody}>{spot.howToGetThere}</Text>
            <Text style={styles.blockMeta}>About {spot.trainMinutes} min by train (typical)</Text>
          </View>

          <Text style={styles.sectionHeading}>Reviews</Text>
          {spot.reviews.map((r) => (
            <View key={r.id} style={styles.reviewCard}>
              <View style={styles.reviewTop}>
                <Text style={styles.reviewUser}>{r.userName}</Text>
                <StarRow rating={r.rating} />
              </View>
              <Text style={styles.reviewBody}>{r.body}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
  },
  missing: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  missingBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 12,
    paddingTop: 4,
  },
  missingText: {
    color: '#a1a1aa',
    fontSize: 16,
    fontWeight: '600',
  },
  heroWrap: {
    height: 300,
    backgroundColor: '#1a1a1f',
  },
  hero: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  heroScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  heroBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 8,
    paddingTop: 4,
  },
  backFab: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 40,
  },
  spotTitle: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.4,
    lineHeight: 32,
    marginBottom: 8,
  },
  workTitle: {
    color: BRAND_RED,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.3,
    marginBottom: 20,
  },
  scoreBlock: {
    marginBottom: 28,
  },
  scoreHuge: {
    color: '#fff',
    fontSize: 44,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    letterSpacing: -1,
  },
  scoreHugeSlash: {
    fontSize: 22,
    fontWeight: '800',
    color: '#a1a1aa',
  },
  scoreCaption: {
    marginTop: 6,
    color: '#71717a',
    fontSize: 13,
    fontWeight: '600',
  },
  sectionHeading: {
    color: '#e4e4e7',
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 12,
  },
  metricGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 22,
  },
  metricCard: {
    width: '47.6%',
    backgroundColor: CARD,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 14,
  },
  metricLabel: {
    color: '#f4f4f5',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  metricSub: {
    color: '#71717a',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 10,
  },
  metricValue: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  metricMax: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9ca3af',
  },
  blockCard: {
    backgroundColor: CARD,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 18,
    marginBottom: 14,
  },
  blockHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  blockTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  blockLead: {
    color: '#fafafa',
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 8,
  },
  blockBody: {
    color: '#a1a1aa',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },
  blockMeta: {
    marginTop: 12,
    color: '#71717a',
    fontSize: 13,
    fontWeight: '600',
  },
  reviewCard: {
    backgroundColor: CARD,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 16,
    marginBottom: 10,
  },
  reviewTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    gap: 12,
  },
  reviewUser: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
    flexShrink: 1,
  },
  starRow: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewBody: {
    color: '#d4d4d8',
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '500',
  },
});
