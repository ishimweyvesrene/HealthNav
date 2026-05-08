import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Clock, MapPin, Award, ChevronRight } from 'lucide-react-native';
import { setSelectedFacility } from '../../store/slices/facilitySlice';

const SearchResultsScreen = ({ route, navigation }) => {
  const { serviceName } = route.params;
  const { results, loading, error } = useSelector((state) => state.facilities);
  const dispatch = useDispatch();

  const renderFacilityCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        dispatch(setSelectedFacility(item));
        navigation.navigate('FacilityDetails');
      }}
    >
      {item.isBestMatch && (
        <View style={styles.bestMatchBadge}>
          <Award size={14} color="#fff" />
          <Text style={styles.bestMatchText}>BEST MATCH</Text>
        </View>
      )}

      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.facilityName}>{item.facility.name}</Text>
          <Text style={styles.facilityLevel}>{item.facility.level.replace('_', ' ')}</Text>
        </View>
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreText}>{(item.score * 100).toFixed(0)}%</Text>
          <Text style={styles.scoreLabel}>Match</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <MapPin size={16} color="#64748b" />
          <Text style={styles.statText}>{item.distanceKm.toFixed(1)} km</Text>
        </View>
        <View style={styles.stat}>
          <Clock size={16} color="#64748b" />
          <Text style={styles.statText}>{item.waitMinutes.toFixed(0)} min wait</Text>
        </View>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.insuranceBadge}>
          <Text style={styles.insuranceText}>
            {item.acceptsInsurance ? 'Accepts your insurance' : 'Insurance info unavailable'}
          </Text>
        </View>
        <ChevronRight size={20} color="#94a3b8" />
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Analyzing nearby facilities...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronRight size={24} color="#1e293b" style={{ transform: [{ rotate: '180deg' }] }} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>{serviceName}</Text>
          <Text style={styles.headerSubTitle}>{results.length} facilities found nearby</Text>
        </View>
      </View>

      <FlatList
        data={results}
        renderItem={renderFacilityCard}
        keyExtractor={(item) => item.facility.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No facilities found</Text>
            <Text style={styles.emptySub}>Try adjusting your search filters or location.</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0'
  },
  backButton: { marginRight: 16 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  headerSubTitle: { fontSize: 14, color: '#64748b' },
  listContent: { padding: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    position: 'relative',
    overflow: 'hidden'
  },
  bestMatchBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: '#059669',
    paddingHorizontal: 12,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomRightRadius: 12
  },
  bestMatchText: { color: '#fff', fontSize: 10, fontWeight: 'bold', marginLeft: 4 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 12 },
  facilityName: { fontSize: 18, fontWeight: '700', color: '#1e293b', flex: 1 },
  facilityLevel: { fontSize: 12, color: '#64748b', marginTop: 2 },
  scoreContainer: { alignItems: 'center', backgroundColor: '#eff6ff', padding: 8, borderRadius: 12 },
  scoreText: { fontSize: 16, fontWeight: 'bold', color: '#2563eb' },
  scoreLabel: { fontSize: 10, color: '#2563eb' },
  statsRow: { flexDirection: 'row', marginTop: 16, borderTopWidth: 1, borderTopColor: '#f1f5f9', paddingTop: 16 },
  stat: { flexDirection: 'row', alignItems: 'center', marginRight: 24 },
  statText: { marginLeft: 6, fontSize: 14, color: '#475569', fontWeight: '500' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  insuranceBadge: { backgroundColor: '#f1f5f9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  insuranceText: { fontSize: 12, color: '#64748b' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 16, fontSize: 16, color: '#64748b' },
  emptyState: { alignItems: 'center', marginTop: 100 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  emptySub: { fontSize: 14, color: '#64748b', marginTop: 4, textAlign: 'center' }
});

export default SearchResultsScreen;
