import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, TextInput, Alert, ScrollView } from 'react-native';
import { Building2, Plus, Edit2, Trash2, ChevronLeft, Save, X } from 'lucide-react-native';
import api from '../../services/api';
import Button from '../../components/common/Button';

const FacilityManagementScreen = ({ navigation }) => {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingFacility, setEditingFacility] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    level: 'LEVEL_I',
    address: '',
    district: '',
    latitude: '',
    longitude: '',
    phone: '',
    email: '',
    isActive: true
  });

  useEffect(() => {
    fetchFacilities();
  }, []);

  const fetchFacilities = async () => {
    try {
      const response = await api.get('/admin/facilities');
      setFacilities(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load facilities');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.name || !formData.latitude || !formData.longitude) {
      Alert.alert('Error', 'Name and Coordinates are required');
      return;
    }

    try {
      if (editingFacility) {
        await api.put(`/admin/facilities/${editingFacility.id}`, formData);
      } else {
        await api.post('/admin/facilities', formData);
      }
      setModalVisible(false);
      fetchFacilities();
      resetForm();
    } catch (error) {
      Alert.alert('Error', 'Failed to save facility');
    }
  };

  const resetForm = () => {
    setEditingFacility(null);
    setFormData({
      name: '',
      level: 'LEVEL_I',
      address: '',
      district: '',
      latitude: '',
      longitude: '',
      phone: '',
      email: '',
      isActive: true
    });
  };

  const openEdit = (facility) => {
    setEditingFacility(facility);
    setFormData({
      ...facility,
      latitude: facility.latitude.toString(),
      longitude: facility.longitude.toString()
    });
    setModalVisible(true);
  };

  const renderFacilityItem = ({ item }) => (
    <View style={styles.facilityCard}>
      <View style={styles.cardInfo}>
        <Text style={styles.facilityName}>{item.name}</Text>
        <Text style={styles.facilityMeta}>{item.level.replace('_', ' ')} • {item.district}</Text>
      </View>
      <View style={styles.cardActions}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => openEdit(item)}>
          <Edit2 size={18} color="#2563eb" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Trash2 size={18} color="#ef4444" />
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
        <Text style={styles.title}>Facilities</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => { resetForm(); setModalVisible(true); }}
        >
          <Plus size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={facilities}
        renderItem={renderFacilityItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{editingFacility ? 'Edit Facility' : 'Add New Facility'}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={24} color="#1e293b" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.form}>
              <Text style={styles.label}>Facility Name</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(t) => setFormData({...formData, name: t})}
              />

              <Text style={styles.label}>Level</Text>
              <View style={styles.levelSelector}>
                {['LEVEL_I', 'LEVEL_II', 'LEVEL_III', 'LEVEL_IV'].map(l => (
                  <TouchableOpacity
                    key={l}
                    style={[styles.levelChip, formData.level === l && styles.activeChip]}
                    onPress={() => setFormData({...formData, level: l})}
                  >
                    <Text style={[styles.chipText, formData.level === l && styles.activeChipText]}>{l.split('_')[1]}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                  <Text style={styles.label}>Latitude</Text>
                  <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                    value={formData.latitude}
                    onChangeText={(t) => setFormData({...formData, latitude: t})}
                  />
                </View>
                <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                  <Text style={styles.label}>Longitude</Text>
                  <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                    value={formData.longitude}
                    onChangeText={(t) => setFormData({...formData, longitude: t})}
                  />
                </View>
              </View>

              <Text style={styles.label}>District</Text>
              <TextInput
                style={styles.input}
                value={formData.district}
                onChangeText={(t) => setFormData({...formData, district: t})}
              />

              <Text style={styles.label}>Address</Text>
              <TextInput
                style={styles.input}
                value={formData.address}
                onChangeText={(t) => setFormData({...formData, address: t})}
              />

              <Button
                title={editingFacility ? "Update Facility" : "Create Facility"}
                onPress={handleSave}
                style={styles.submitBtn}
              />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { padding: 24, paddingTop: 60, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backBtn: { padding: 4 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  addBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#2563eb', alignItems: 'center', justifyContent: 'center' },
  list: { padding: 20 },
  facilityCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  cardInfo: { flex: 1 },
  facilityName: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
  facilityMeta: { fontSize: 12, color: '#64748b', marginTop: 2 },
  cardActions: { flexDirection: 'row' },
  actionBtn: { marginLeft: 12, padding: 8 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 24, maxHeight: '90%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  form: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 8, marginTop: 16 },
  input: { backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12, padding: 12, fontSize: 16, color: '#1e293b' },
  levelSelector: { flexDirection: 'row', justifyContent: 'space-between' },
  levelChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: '#f1f5f9', flex: 0.23, alignItems: 'center' },
  activeChip: { backgroundColor: '#2563eb' },
  chipText: { fontSize: 12, color: '#64748b', fontWeight: 'bold' },
  activeChipText: { color: '#fff' },
  row: { flexDirection: 'row' },
  submitBtn: { marginTop: 32, marginBottom: 40 }
});

export default FacilityManagementScreen;
