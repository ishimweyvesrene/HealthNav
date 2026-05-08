import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchServices, fetchInsurance } from '../../store/slices/masterDataSlice';
import { searchFacilities } from '../../store/slices/facilitySlice';
import { useLocation } from '../../hooks/useLocation';
import { MapPin, Search, ChevronRight } from 'lucide-react-native';
import Button from '../../components/common/Button';

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { services, insurance } = useSelector((state) => state.masterData);
  const { location, loading: locLoading, errorMsg: locError } = useLocation();

  const [selectedService, setSelectedService] = useState(null);
  const [selectedInsurance, setSelectedInsurance] = useState(null);

  useEffect(() => {
    dispatch(fetchServices());
    dispatch(fetchInsurance());
  }, [dispatch]);

  const handleSearch = () => {
    if (!location) return;
    if (!selectedService) {
      alert('Please select a service');
      return;
    }

    dispatch(searchFacilities({
      lat: location.latitude,
      lng: location.longitude,
      serviceId: selectedService.id,
      insuranceId: selectedInsurance?.id
    }));

    navigation.navigate('SearchResults', {
      serviceName: selectedService.name,
      userLocation: location
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Find the Best Care</Text>
        <Text style={styles.subGreeting}>Kigali Healthcare Navigator</Text>
      </View>

      <View style={styles.locationCard}>
        <MapPin size={20} color="#2563eb" />
        <View style={styles.locationTextContainer}>
          <Text style={styles.locationLabel}>Your Location</Text>
          {locLoading ? (
            <ActivityIndicator size="small" color="#2563eb" />
          ) : (
            <Text style={styles.locationValue}>
              {locError ? 'Manual Location Required' : `${location?.latitude.toFixed(4)}, ${location?.longitude.toFixed(4)}`}
            </Text>
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What service do you need?</Text>
        <View style={styles.grid}>
          {services.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={[
                styles.serviceCard,
                selectedService?.id === service.id && styles.selectedCard
              ]}
              onPress={() => setSelectedService(service)}
            >
              <Text style={styles.serviceName}>{service.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Insurance (Optional)</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.insuranceList}>
          {insurance.map((ins) => (
            <TouchableOpacity
              key={ins.id}
              style={[
                styles.chip,
                selectedInsurance?.id === ins.id && styles.selectedChip
              ]}
              onPress={() => setSelectedInsurance(selectedInsurance?.id === ins.id ? null : ins)}
            >
              <Text style={[
                styles.chipText,
                selectedInsurance?.id === ins.id && styles.selectedChipText
              ]}>{ins.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <Button
        title="Find Facilities"
        onPress={handleSearch}
        style={styles.searchButton}
        loading={false}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', padding: 20 },
  header: { marginTop: 40, marginBottom: 30 },
  greeting: { fontSize: 28, fontWeight: 'bold', color: '#1e293b' },
  subGreeting: { fontSize: 16, color: '#64748b', marginTop: 4 },
  locationCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  locationTextContainer: { marginLeft: 12 },
  locationLabel: { fontSize: 12, color: '#64748b' },
  locationValue: { fontSize: 14, fontWeight: '600', color: '#1e293b' },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1e293b', marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  serviceCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedCard: { borderColor: '#2563eb', backgroundColor: '#eff6ff' },
  serviceName: { fontSize: 14, fontWeight: '600', color: '#1e293b', textAlign: 'center' },
  insuranceList: { flexDirection: 'row' },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  selectedChip: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  chipText: { color: '#64748b', fontWeight: '500' },
  selectedChipText: { color: '#fff' },
  searchButton: { marginTop: 10, marginBottom: 40 },
});

export default HomeScreen;
