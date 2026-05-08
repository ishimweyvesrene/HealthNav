import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share, Alert, Platform } from 'react-native';
import { CheckCircle, Calendar as CalendarIcon, MapPin, Share2, Home, CalendarCheck } from 'lucide-react-native';
import Button from '../../components/common/Button';
import * as Calendar from 'expo-calendar';

const AppointmentSuccessScreen = ({ route, navigation }) => {
  const { appointment } = route.params;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `My HealthNav Appointment Ref: ${appointment.referenceNumber}\nDate: ${appointment.appointmentDate}\nTime: ${appointment.appointmentTime}\nFacility: ${appointment.facilityId}`,
      });
    } catch (error) {
      console.error(error.message);
    }
  };

  const addToCalendar = async () => {
    const { status } = await Calendar.requestCalendarPermissionsAsync();
    if (status === 'granted') {
      const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
      const defaultCalendar = Platform.OS === 'ios'
        ? await Calendar.getDefaultCalendarAsync()
        : calendars.find(cal => cal.isPrimary) || calendars[0];

      if (defaultCalendar) {
        try {
          const startDate = new Date(`${appointment.appointmentDate}T${appointment.appointmentTime}:00`);
          const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour duration

          await Calendar.createEventAsync(defaultCalendar.id, {
            title: `HealthNav Appointment: ${appointment.referenceNumber}`,
            startDate,
            endDate,
            location: `Facility ID: ${appointment.facilityId}`,
            notes: appointment.reason,
          });
          Alert.alert('Success', 'Event added to your calendar');
        } catch (e) {
          Alert.alert('Error', 'Could not add event to calendar');
        }
      }
    } else {
      Alert.alert('Permission Denied', 'Calendar access is required to add events.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <CheckCircle size={80} color="#059669" />
        </View>

        <Text style={styles.title}>Booking Confirmed!</Text>
        <Text style={styles.subtitle}>Your appointment has been successfully scheduled.</Text>

        <View style={styles.refCard}>
          <Text style={styles.refLabel}>Reference Number</Text>
          <Text style={styles.refNumber}>{appointment.referenceNumber}</Text>
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <CalendarIcon size={20} color="#64748b" />
            <Text style={styles.detailText}>{appointment.appointmentDate} at {appointment.appointmentTime}</Text>
          </View>
          <View style={styles.detailRow}>
            <MapPin size={20} color="#64748b" />
            <Text style={styles.detailText}>Facility: {appointment.facilityId}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.actionRow} onPress={addToCalendar}>
          <CalendarCheck size={20} color="#2563eb" />
          <Text style={styles.actionText}>Add to Calendar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionRow} onPress={handleShare}>
          <Share2 size={20} color="#2563eb" />
          <Text style={styles.actionText}>Share Appointment Details</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Button
          title="Back to Home"
          onPress={() => navigation.navigate('Main')}
          style={styles.homeBtn}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconContainer: { marginBottom: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1e293b', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#64748b', textAlign: 'center', marginTop: 8, marginBottom: 40 },
  refCard: {
    backgroundColor: '#f1f5f9',
    padding: 24,
    borderRadius: 20,
    width: '100%',
    alignItems: 'center',
    marginBottom: 32,
  },
  refLabel: { fontSize: 14, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1 },
  refNumber: { fontSize: 32, fontWeight: 'bold', color: '#1e293b', marginTop: 8 },
  detailsContainer: { width: '100%', marginBottom: 32 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  detailText: { marginLeft: 12, fontSize: 16, color: '#475569' },
  actionRow: { flexDirection: 'row', alignItems: 'center', padding: 12, width: '100%', marginBottom: 8 },
  actionText: { marginLeft: 12, color: '#2563eb', fontWeight: '600', fontSize: 16 },
  footer: { paddingBottom: 20 },
  homeBtn: { width: '100%' }
});

export default AppointmentSuccessScreen;
