import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import { MapPin, Phone, Mail, Clock, Shield, CheckCircle, Navigation } from 'lucide-react-native';
import Button from '../../components/common/Button';

const FacilityDetailsScreen = ({ navigation }) => {
  const { selectedFacility } = useSelector((state) => state.facilities);

  if (!selectedFacility) return null;

  const { facility, distanceKm, waitMinutes, acceptsInsurance } = selectedFacility;

  const handleOpenNavigation = () => {
    const scheme = Platform.select({ ios: 'maps:0,0?q=', android: 'geo:0,0?q=' });
    const latLng = `${facility.latitude},${facility.longitude}`;
    const label = facility.name;
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`
    });

    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imagePlaceholder}>
        <Text style={styles.imagePlaceholderText}>{facility.name[0]}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{facility.name}</Text>
          <Text style={styles.level}>{facility.level.replace('_', ' ')}</Text>
        </View>

        <View style={styles.quickStats}>
          <View style={styles.statBox}>
            <Clock size={20} color="#2563eb" />
            <Text style={styles.statValue}>{waitMinutes.toFixed(0)} min</Text>
            <Text style={styles.statLabel}>Wait Time</Text>
          </View>
          <View style={styles.statBox}>
            <MapPin size={20} color="#2563eb" />
            <Text style={styles.statValue}>{distanceKm.toFixed(1)} km</Text>
            <Text style={styles.statLabel}>Distance</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location & Contact</Text>
          <View style={styles.infoRow}>
            <MapPin size={18} color="#64748b" />
            <Text style={styles.infoText}>{facility.address}, {facility.district}</Text>
          </View>
          <View style={styles.infoRow}>
            <Phone size={18} color="#64748b" />
            <Text style={styles.infoText}>{facility.phone || '+250 XXX XXX XXX'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Mail size={18} color="#64748b" />
            <Text style={styles.infoText}>{facility.email || 'contact@facility.rw'}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Insurance Compatibility</Text>
          <View style={styles.insuranceBox}>
            <Shield size={20} color={acceptsInsurance ? '#059669' : '#94a3b8'} />
            <Text style={[styles.insuranceText, { color: acceptsInsurance ? '#059669' : '#64748b' }]}>
              {acceptsInsurance ? 'Accepts your insurance plan' : 'May not accept selected insurance'}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Services</Text>
          <View style={styles.serviceList}>
            {/* Logic to show actual services from backend will be added */}
            <View style={styles.serviceItem}>
              <CheckCircle size={16} color="#2563eb" />
              <Text style={styles.serviceItemText}>General Consultation</Text>
            </View>
            <View style={styles.serviceItem}>
              <CheckCircle size={16} color="#2563eb" />
              <Text style={styles.serviceItemText}>Emergency Care</Text>
            </View>
          </View>
        </View>

        <View style={styles.actionContainer}>
          <Button
            title="Book Appointment"
            onPress={() => navigation.navigate('BookAppointment')}
          />
          <Button
            title="Start Navigation"
            variant="outline"
            onPress={handleOpenNavigation}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  imagePlaceholder: {
    height: 200,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholderText: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  content: { padding: 24, borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30, backgroundColor: '#fff' },
  header: { marginBottom: 24 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#1e293b' },
  level: { fontSize: 14, color: '#64748b', marginTop: 4 },
  quickStats: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32 },
  statBox: {
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    width: '48%',
  },
  statValue: { fontSize: 18, fontWeight: 'bold', color: '#1e293b', marginTop: 8 },
  statLabel: { fontSize: 12, color: '#64748b', marginTop: 2 },
  section: { marginBottom: 32 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1e293b', marginBottom: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  infoText: { marginLeft: 12, fontSize: 15, color: '#475569' },
  insuranceBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    padding: 16,
    borderRadius: 12,
  },
  insuranceText: { marginLeft: 12, fontWeight: '600' },
  serviceList: { flexDirection: 'row', flexWrap: 'wrap' },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8
  },
  serviceItemText: { marginLeft: 8, fontSize: 14, color: '#475569' },
  actionContainer: { marginTop: 10, marginBottom: 40 }
});

export default FacilityDetailsScreen;
