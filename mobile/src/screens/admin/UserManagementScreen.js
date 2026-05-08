import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import { Users, UserPlus, Shield, Mail, Building, X, ChevronLeft } from 'lucide-react-native';
import api from '../../services/api';
import Button from '../../components/common/Button';

const UserManagementScreen = ({ navigation }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    role: 'STAFF',
    facilityId: ''
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      // Note: We need a backend endpoint for this. I'll assume /admin/users exists or I'll add it.
      const response = await api.get('/admin/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async () => {
    if (!formData.email) {
      Alert.alert('Error', 'Email is required');
      return;
    }

    try {
      await api.post('/admin/users', formData);
      setModalVisible(false);
      fetchUsers();
      setFormData({ email: '', role: 'STAFF', facilityId: '' });
      Alert.alert('Success', 'User created with default password: Default@123');
    } catch (error) {
      Alert.alert('Error', 'Failed to create user');
    }
  };

  const renderUserItem = ({ item }) => (
    <View style={styles.userCard}>
      <View style={styles.userAvatar}>
        <Text style={styles.avatarText}>{item.email[0].toUpperCase()}</Text>
      </View>
      <View style={styles.userInfo}>
        <Text style={styles.userEmail}>{item.email}</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>{item.role}</Text>
        </View>
      </View>
      <Shield size={18} color={item.role === 'ADMIN' ? '#7c3aed' : '#94a3b8'} />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.title}>User Management</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => setModalVisible(true)}>
          <UserPlus size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={users}
        renderItem={renderUserItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Staff</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={24} color="#1e293b" />
              </TouchableOpacity>
            </View>

            <View style={styles.form}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                placeholder="staff@facility.rw"
                value={formData.email}
                onChangeText={(t) => setFormData({...formData, email: t})}
                autoCapitalize="none"
              />

              <Text style={styles.label}>Role</Text>
              <View style={styles.roleSelector}>
                {['STAFF', 'ADMIN'].map(r => (
                  <TouchableOpacity
                    key={r}
                    style={[styles.roleBtn, formData.role === r && styles.activeRole]}
                    onPress={() => setFormData({...formData, role: r})}
                  >
                    <Text style={[styles.roleBtnText, formData.role === r && styles.activeRoleText]}>{r}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>Facility ID (Optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="UUID"
                value={formData.facilityId}
                onChangeText={(t) => setFormData({...formData, facilityId: t})}
              />

              <Button title="Create Account" onPress={handleCreateUser} style={styles.submitBtn} />
            </View>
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
  addBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#7c3aed', alignItems: 'center', justifyContent: 'center' },
  list: { padding: 20 },
  userCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center' },
  userAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#f1f5f9', alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  avatarText: { fontWeight: 'bold', color: '#64748b' },
  userInfo: { flex: 1 },
  userEmail: { fontSize: 15, fontWeight: '600', color: '#1e293b' },
  roleBadge: { backgroundColor: '#eff6ff', alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, marginTop: 4 },
  roleText: { fontSize: 10, fontWeight: 'bold', color: '#2563eb' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 24 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  form: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 8, marginTop: 16 },
  input: { backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12, padding: 12, fontSize: 16 },
  roleSelector: { flexDirection: 'row', marginTop: 8 },
  roleBtn: { flex: 1, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#e2e8f0', marginRight: 8, alignItems: 'center' },
  activeRole: { backgroundColor: '#7c3aed', borderColor: '#7c3aed' },
  roleBtnText: { color: '#64748b', fontWeight: 'bold' },
  activeRoleText: { color: '#fff' },
  submitBtn: { marginTop: 32 }
});

export default UserManagementScreen;
