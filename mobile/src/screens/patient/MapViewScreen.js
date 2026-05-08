import React, { useRef } from 'react';
import { View, StyleSheet, Dimensions, Text, ScrollView, TouchableOpacity } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { useSelector } from 'react-redux';
import { Clock, MapPin, ChevronRight } from 'lucide-react-native';

const MapViewScreen = ({ navigation }) => {
  const { results } = useSelector((state) => state.facilities);
  const mapRef = useRef(null);

  const initialRegion = {
    latitude: -1.9441, // Default Kigali Center
    longitude: 30.0619,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const getMarkerColor = (item) => {
    if (item.isBestMatch) return '#059669'; // Green
    if (item.score > 0.7) return '#f59e0b'; // Yellow/Orange
    return '#ef4444'; // Red
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={initialRegion}
      >
        {results.map((item) => (
          <Marker
            key={item.facility.id}
            coordinate={{
              latitude: item.facility.latitude,
              longitude: item.facility.longitude,
            }}
            title={item.facility.name}
            description={`${item.waitMinutes.toFixed(0)} min wait`}
            pinColor={getMarkerColor(item)}
          />
        ))}
      </MapView>

      <View style={styles.overlay}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.cardList}
        >
          {results.map((item) => (
            <TouchableOpacity
              key={item.facility.id}
              style={styles.facilityCard}
              onPress={() => navigation.navigate('FacilityDetails')}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.cardName}>{item.facility.name}</Text>
                <View style={[styles.statusDot, { backgroundColor: getMarkerColor(item) }]} />
              </View>
              <View style={styles.cardStats}>
                <View style={styles.stat}>
                  <Clock size={14} color="#64748b" />
                  <Text style={styles.statText}>{item.waitMinutes.toFixed(0)}m</Text>
                </View>
                <View style={styles.stat}>
                  <MapPin size={14} color="#64748b" />
                  <Text style={styles.statText}>{item.distanceKm.toFixed(1)}km</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFillObject },
  map: { ...StyleSheet.absoluteFillObject },
  overlay: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
  },
  cardList: {
    paddingLeft: 20,
  },
  facilityCard: {
    backgroundColor: '#fff',
    width: Dimensions.get('window').width - 60,
    marginRight: 20,
    padding: 20,
    borderRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardName: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
  cardStats: { flexDirection: 'row', marginTop: 12 },
  stat: { flexDirection: 'row', alignItems: 'center', marginRight: 16 },
  statText: { marginLeft: 6, fontSize: 14, color: '#64748b' }
});

export default MapViewScreen;
