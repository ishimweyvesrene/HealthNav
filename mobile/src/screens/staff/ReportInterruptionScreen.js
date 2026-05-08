import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, Alert, TouchableOpacity, ScrollView } from 'react-native';
import { AlertTriangle, Clock, ChevronLeft, FileText } from 'lucide-react-native';
import Button from '../../components/common/Button';
import api from '../../services/api';

const ReportInterruptionScreen = ({ route, navigation }) => {
  const { facilityId } = route.params;
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [reason, setReason] = useState('OVERCAPACITY');
  const [notes, setNotes] = useState('');
  const [resumeTime, setResumeTime] = useState('');
  const [loading, setLoading] = useState(false);

  const reasons = [
    { label: 'Overcapacity', value: 'OVERCAPACITY' },
    { label: 'Technical Issue', value: 'TECHNICAL_ISSUE' },
    { label: 'Staff Unavailable', value: 'STAFF_UNAVAILABLE' },
    { label: 'Maintenance', value: 'MAINTENANCE' },
    { label: 'Other', value: 'OTHER' }
  ];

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

  const handleSubmit = async () => {
    if (!selectedService || !notes) {
      Alert.alert('Error', 'Please select a service and provide notes');
      return;
    }

    setLoading(true);
    try {
      await api.post(`/staff/facilities/${facilityId}/interruptions`, {
        serviceId: selectedService.id,
        reason: reason,
        notes: notes,
        expectedResumeTime: resumeTime ? new Date().toISOString() : null // Simplified for now
      });
      Alert.alert('Reported', 'Interruption has been logged and service disabled.', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Could not submit interruption report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.title}>Report Interruption</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.warningBox}>
          <AlertTriangle size={20} color="#991b1b" />
          <Text style={styles.warningText}>
            Submitting this will immediately show the service as "Unavailable" to patients.
          </Text>
        </View>

        <Text style={styles.label}>Select Affected Service</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.serviceSelector}>
          {services.map((s) => (
            <TouchableOpacity
              key={s.id}
              style={[styles.serviceChip, selectedService?.id === s.id && styles.activeChip]}
              onPress={() => setSelectedService(s)}
            >
              <Text style={[styles.chipText, selectedService?.id === s.id && styles.activeChipText]}>{s.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.label}>Reason</Text>
        <View style={styles.reasonGrid}>
          {reasons.map((r) => (
            <TouchableOpacity
              key={r.value}
              style={[styles.reasonItem, reason === r.value && styles.activeReason]}
              onPress={() => setReason(r.value)}
            >
              <Text style={[styles.reasonText, reason === r.value && styles.activeReasonText]}>{r.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Detailed Notes</Text>
          <View style={styles.textAreaContainer}>
            <FileText size={20} color="#94a3b8" style={{ marginTop: 12 }} />
            <TextInput
              style={styles.textArea}
              placeholder="Explain the situation briefly..."
              multiline
              numberOfLines={4}
              value={notes}
              onChangeText={setNotes}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Expected Resume Time (Optional)</Text>
          <View style={styles.inputContainer}>
            <Clock size={20} color="#94a3b8" />
            <TextInput
              style={styles.input}
              placeholder="e.g. 2 hours, Tomorrow"
              value={resumeTime}
              onChangeText={setResumeTime}
            />
          </View>
        </View>

        <Button
          title="Broadcast Interruption"
          onPress={handleSubmit}
          loading={loading}
          style={styles.submitBtn}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { padding: 24, paddingTop: 60, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center' },
  backBtn: { marginRight: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  content: { padding: 24 },
  warningBox: { backgroundColor: '#fee2e2', padding: 16, borderRadius: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  warningText: { color: '#991b1b', fontSize: 13, fontWeight: '500', marginLeft: 12, flex: 1 },
  label: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 12 },
  serviceSelector: { flexDirection: 'row', marginBottom: 24 },
  serviceChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', marginRight: 8, borderWidth: 1, borderColor: '#e2e8f0' },
  activeChip: { backgroundColor: '#ef4444', borderColor: '#ef4444' },
  chipText: { color: '#64748b' },
  activeChipText: { color: '#fff' },
  reasonGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 },
  reasonItem: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, backgroundColor: '#fff', marginRight: 8, marginBottom: 8, borderWidth: 1, borderColor: '#e2e8f0' },
  activeReason: { backgroundColor: '#f1f5f9', borderColor: '#475569' },
  reasonText: { fontSize: 13, color: '#64748b' },
  activeReasonText: { color: '#1e293b', fontWeight: '600' },
  inputGroup: { marginBottom: 24 },
  textAreaContainer: { flexDirection: 'row', backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12, paddingHorizontal: 16 },
  textArea: { flex: 1, paddingVertical: 12, marginLeft: 12, fontSize: 16, color: '#1e293b', textAlignVertical: 'top' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12, paddingHorizontal: 16 },
  input: { flex: 1, paddingVertical: 14, marginLeft: 12, fontSize: 16, color: '#1e293b' },
  submitBtn: { backgroundColor: '#ef4444', marginTop: 10, marginBottom: 40 }
});

export default ReportInterruptionScreen;
