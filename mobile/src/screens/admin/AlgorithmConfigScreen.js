import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { ChevronLeft, Info, Save } from 'lucide-react-native';
import Button from '../../components/common/Button';
import api from '../../services/api';

const AlgorithmConfigScreen = ({ navigation }) => {
  const [weights, setWeights] = useState({
    weightDistance: 0.30,
    weightWaitingTime: 0.30,
    weightAvailability: 0.30,
    weightInsurance: 0.10
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      const response = await api.get('/admin/algorithm-config');
      setWeights({
        weightDistance: response.data.weightDistance,
        weightWaitingTime: response.data.weightWaitingTime,
        weightAvailability: response.data.weightAvailability,
        weightInsurance: response.data.weightInsurance
      });
    } catch (error) {
      console.error('Failed to fetch config');
    }
  };

  const total = parseFloat((weights.weightDistance + weights.weightWaitingTime + weights.weightAvailability + weights.weightInsurance).toFixed(2));

  const handleSave = async () => {
    if (Math.abs(total - 1.0) > 0.001) {
      Alert.alert('Invalid Weights', 'The sum of all weights must be exactly 1.00');
      return;
    }

    setLoading(true);
    try {
      await api.put('/admin/algorithm-config', weights);
      Alert.alert('Success', 'Algorithm weights updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to update configuration');
    } finally {
      setLoading(false);
    }
  };

  const renderSlider = (label, key, value) => (
    <View style={styles.sliderGroup}>
      <View style={styles.sliderHeader}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.valueText}>{(value * 100).toFixed(0)}%</Text>
      </View>
      {/* Note: In a real production app, use @react-native-community/slider */}
      {/* Using simple buttons for simulation here */}
      <View style={styles.adjustRow}>
        <TouchableOpacity
          style={styles.adjustBtn}
          onPress={() => setWeights({ ...weights, [key]: Math.max(0, value - 0.05) })}
        >
          <Text style={styles.adjustBtnText}>-</Text>
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${value * 100}%` }]} />
        </View>
        <TouchableOpacity
          style={styles.adjustBtn}
          onPress={() => setWeights({ ...weights, [key]: Math.min(1, value + 0.05) })}
        >
          <Text style={styles.adjustBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.title}>Algorithm Config</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.infoCard}>
          <Info size={20} color="#2563eb" />
          <Text style={styles.infoText}>
            Adjust weights to change how facilities are ranked for patients.
            Total sum must be 100%.
          </Text>
        </View>

        {renderSlider('Distance Proximity', 'weightDistance', weights.weightDistance)}
        {renderSlider('Waiting Time', 'weightWaitingTime', weights.weightWaitingTime)}
        {renderSlider('Service Availability', 'weightAvailability', weights.weightAvailability)}
        {renderSlider('Insurance Compatibility', 'weightInsurance', weights.weightInsurance)}

        <View style={[styles.totalCard, total !== 1.0 && styles.totalCardError]}>
          <Text style={styles.totalLabel}>Current Total</Text>
          <Text style={[styles.totalValue, total !== 1.0 && styles.totalValueError]}>
            {(total * 100).toFixed(0)}%
          </Text>
        </View>

        <Button
          title="Apply Configuration"
          onPress={handleSave}
          loading={loading}
          style={styles.saveBtn}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { padding: 24, paddingTop: 60, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center' },
  backBtn: { marginRight: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  content: { padding: 24 },
  infoCard: { backgroundColor: '#eff6ff', padding: 16, borderRadius: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 32 },
  infoText: { color: '#2563eb', fontSize: 13, marginLeft: 12, flex: 1 },
  sliderGroup: { marginBottom: 32 },
  sliderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  label: { fontSize: 16, fontWeight: '600', color: '#1e293b' },
  valueText: { fontSize: 16, fontWeight: 'bold', color: '#2563eb' },
  adjustRow: { flexDirection: 'row', alignItems: 'center' },
  adjustBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#e2e8f0' },
  adjustBtnText: { fontSize: 20, color: '#1e293b' },
  progressContainer: { flex: 1, height: 8, backgroundColor: '#e2e8f0', borderRadius: 4, marginHorizontal: 16 },
  progressBar: { height: 8, backgroundColor: '#2563eb', borderRadius: 4 },
  totalCard: { backgroundColor: '#fff', padding: 20, borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, borderWidth: 1, borderColor: '#e2e8f0' },
  totalCardError: { borderColor: '#ef4444', backgroundColor: '#fef2f2' },
  totalLabel: { fontSize: 16, fontWeight: '600', color: '#475569' },
  totalValue: { fontSize: 24, fontWeight: 'bold', color: '#059669' },
  totalValueError: { color: '#ef4444' },
  saveBtn: { marginBottom: 40 }
});

export default AlgorithmConfigScreen;
