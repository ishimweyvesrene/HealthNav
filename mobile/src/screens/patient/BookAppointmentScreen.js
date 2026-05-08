import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useSelector } from 'react-redux';
import { Calendar as CalendarIcon, Clock, User, FileText, ChevronRight } from 'lucide-react-native';
import Button from '../../components/common/Button';
import { appointmentService } from '../../services/api';

const BookAppointmentScreen = ({ navigation }) => {
  const { selectedFacility } = useSelector((state) => state.facilities);
  const { services } = useSelector((state) => state.masterData);

  const [formData, setFormData] = useState({
    patientName: '',
    patientPhone: '',
    serviceId: selectedFacility?.serviceId || '',
    doctorName: '',
    appointmentDate: new Date().toISOString().split('T')[0],
    appointmentTime: '09:00',
    reason: '',
  });

  const [loading, setLoading] = useState(false);

  const handleBook = async () => {
    if (!formData.patientName || !formData.patientPhone || !formData.reason) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...formData,
        facilityId: selectedFacility.facility.id,
      };
      const response = await appointmentService.book(payload);
      navigation.navigate('AppointmentSuccess', { appointment: response.data });
    } catch (error) {
      Alert.alert('Booking Failed', error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Book Appointment</Text>
        <Text style={styles.subtitle}>At {selectedFacility?.facility.name}</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name *</Text>
          <View style={styles.inputContainer}>
            <User size={20} color="#94a3b8" />
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              value={formData.patientName}
              onChangeText={(val) => setFormData({ ...formData, patientName: val })}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone Number *</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="+250 XXX XXX XXX"
              keyboardType="phone-pad"
              value={formData.patientPhone}
              onChangeText={(val) => setFormData({ ...formData, patientPhone: val })}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.label}>Date</Text>
            <View style={styles.inputContainer}>
              <CalendarIcon size={20} color="#94a3b8" />
              <TextInput
                style={styles.input}
                value={formData.appointmentDate}
                placeholder="YYYY-MM-DD"
                onChangeText={(val) => setFormData({ ...formData, appointmentDate: val })}
              />
            </View>
          </View>
          <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
            <Text style={styles.label}>Time</Text>
            <View style={styles.inputContainer}>
              <Clock size={20} color="#94a3b8" />
              <TextInput
                style={styles.input}
                value={formData.appointmentTime}
                placeholder="HH:MM"
                onChangeText={(val) => setFormData({ ...formData, appointmentTime: val })}
              />
            </View>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Reason for Visit *</Text>
          <View style={[styles.inputContainer, { alignItems: 'flex-start', paddingTop: 12 }]}>
            <FileText size={20} color="#94a3b8" style={{ marginTop: 4 }} />
            <TextInput
              style={[styles.input, { height: 100 }]}
              placeholder="Describe your symptoms or reason for visit"
              multiline
              value={formData.reason}
              onChangeText={(val) => setFormData({ ...formData, reason: val })}
            />
          </View>
        </View>

        <Button
          title="Confirm Booking"
          onPress={handleBook}
          loading={loading}
          style={styles.submitBtn}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { padding: 24, paddingTop: 60, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1e293b' },
  subtitle: { fontSize: 16, color: '#64748b', marginTop: 4 },
  form: { padding: 24 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 8 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  input: { flex: 1, paddingVertical: 12, marginLeft: 12, fontSize: 16, color: '#1e293b' },
  row: { flexDirection: 'row' },
  submitBtn: { marginTop: 20, marginBottom: 40 }
});

export default BookAppointmentScreen;
