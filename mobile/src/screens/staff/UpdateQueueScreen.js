import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, Alert, TouchableOpacity } from 'react-native';
import { Users, Clock, Save, ChevronLeft } from 'lucide-react-native';
import Button from '../../components/common/Button';
import api from '../../services/api';

const UpdateQueueScreen = ({ route, navigation }) => {
  const { facilityId } = route.params;
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [patientsWaiting, setPatientsWaiting] = useState('');
  const [avgTime, setAvgTime] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get('/services');
        setServices(response.data);
        if (response.data.length > 0) setSelectedService(response.data[0]);
      } catch (error) {
        Alert.alert('Error', 'Failed to load services');
      }
    };
    fetchServices();
  }, []);

  const handleUpdate = async () => {
    if (!patientsWaiting || !avgTime || !selectedService) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await api.post(`/staff/facilities/${facilityId}/queue`, {
        serviceId: selectedService.id,
        patientsWaiting: parseInt(patientsWaiting),
        avgConsultationTime: parseFloat(avgTime)
      });
      Alert.alert('Success', 'Queue data updated successfully', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Update Failed', 'Could not update queue data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.title}>Update Queue</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>Select Service</Text>
        <View style={styles.serviceSelector}>
          {services.map((s) => (
            <TouchableOpacity
              key={s.id}
              style={[styles.serviceChip, selectedService?.id === s.id && styles.activeChip]}
              onPress={() => setSelectedService(s)}
            >
              <Text style={[styles.chipText, selectedService?.id === s.id && styles.activeChipText]}>{s.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Patients Currently Waiting</Text>
          <View style={styles.inputContainer}>
            <Users size={20} color="#94a3b8" />
            <TextInput
              style={styles.input}
              placeholder="e.g. 10"
              keyboardType="numeric"
              value={patientsWaiting}
              onChangeText={setPatientsWaiting}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Avg. Consultation Time (minutes)</Text>
          <View style={styles.inputContainer}>
            <Clock size={20} color="#94a3b8" />
            <TextInput
              style={styles.input}
              placeholder="e.g. 15"
              keyboardType="numeric"
              value={avgTime}
              onChangeText={setAvgTime}
            />
          </View>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Calculation Preview</Text>
          <Text style={styles.infoValue}>
            Estimated Wait: { (patientsWaiting && avgTime) ? (parseInt(patientsWaiting) * parseFloat(avgTime)) : 0 } minutes
          </Text>
        </View>

        <Button
          title="Save Changes"
          onPress={handleUpdate}
          loading={loading}
          style={styles.saveBtn}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { padding: 24, paddingTop: 60, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center' },
  backBtn: { marginRight: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  content: { padding: 24 },
  label: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 12 },
  serviceSelector: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 },
  serviceChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', marginRight: 8, marginBottom: 8, borderWidth: 1, borderColor: '#e2e8f0' },
  activeChip: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  chipText: { color: '#64748b' },
  activeChipText: { color: '#fff' },
  inputGroup: { marginBottom: 24 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12, paddingHorizontal: 16 },
  input: { flex: 1, paddingVertical: 14, marginLeft: 12, fontSize: 16, color: '#1e293b' },
  infoBox: { backgroundColor: '#eff6ff', padding: 20, borderRadius: 16, marginBottom: 32 },
  infoTitle: { fontSize: 12, color: '#2563eb', fontWeight: 'bold', textTransform: 'uppercase' },
  infoValue: { fontSize: 18, fontWeight: 'bold', color: '#1e293b', marginTop: 4 },
  saveBtn: { marginTop: 10 }
});

export default UpdateQueueScreen;
