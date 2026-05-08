import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import { Users, AlertTriangle, Settings, Activity, Clock, RefreshCw } from 'lucide-react-native';
import api from '../../services/api';

const StaffDashboardScreen = ({ route, navigation }) => {
  const { facilityId } = route.params;
  const [facility, setFacility] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/facilities/${facilityId}`);
      setFacility(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load dashboard data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.center}>
        <Activity color="#2563eb" size="large" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.header}>
        <Text style={styles.facilityName}>{facility?.name || 'Loading...'}</Text>
        <Text style={styles.roleLabel}>Staff Dashboard</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Users size={24} color="#2563eb" />
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Waiting</Text>
        </View>
        <View style={styles.statCard}>
          <Clock size={24} color="#059669" />
          <Text style={styles.statValue}>24m</Text>
          <Text style={styles.statLabel}>Avg Wait</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('UpdateQueue', { facilityId })}
        >
          <View style={[styles.actionIcon, { backgroundColor: '#eff6ff' }]}>
            <Users size={20} color="#2563eb" />
          </View>
          <View style={styles.actionInfo}>
            <Text style={styles.actionTitle}>Update Queue Size</Text>
            <Text style={styles.actionSub}>Current: 12 patients</Text>
          </View>
          <RefreshCw size={18} color="#94a3b8" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('ReportInterruption', { facilityId })}
        >
          <View style={[styles.actionIcon, { backgroundColor: '#fef2f2' }]}>
            <AlertTriangle size={20} color="#ef4444" />
          </View>
          <View style={styles.actionInfo}>
            <Text style={styles.actionTitle}>Report Interruption</Text>
            <Text style={styles.actionSub}>Notify patients of delays</Text>
          </View>
          <Settings size={18} color="#94a3b8" />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Service Status</Text>
        <View style={styles.statusList}>
          <View style={styles.statusItem}>
            <Text style={styles.statusName}>General Consultation</Text>
            <View style={[styles.statusBadge, { backgroundColor: '#dcfce7' }]}>
              <Text style={[styles.statusText, { color: '#166534' }]}>Operational</Text>
            </View>
          </View>
          <View style={styles.statusItem}>
            <Text style={styles.statusName}>Emergency Room</Text>
            <View style={[styles.statusBadge, { backgroundColor: '#fee2e2' }]}>
              <Text style={[styles.statusText, { color: '#991b1b' }]}>Limited</Text>
            </View>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.logoutText}>Logout from Secure Session</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { padding: 24, paddingTop: 60, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  facilityName: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  roleLabel: { fontSize: 14, color: '#64748b', marginTop: 4 },
  statsGrid: { flexDirection: 'row', padding: 20, justifyContent: 'space-between' },
  statCard: {
    backgroundColor: '#fff',
    width: '48%',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  statValue: { fontSize: 24, fontWeight: 'bold', color: '#1e293b', marginTop: 8 },
  statLabel: { fontSize: 12, color: '#64748b', marginTop: 2 },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#475569', marginBottom: 12 },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9'
  },
  actionIcon: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  actionInfo: { flex: 1, marginLeft: 12 },
  actionTitle: { fontSize: 16, fontWeight: '600', color: '#1e293b' },
  actionSub: { fontSize: 12, color: '#64748b', marginTop: 2 },
  statusList: { backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 16 },
  statusItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9'
  },
  statusName: { fontSize: 14, color: '#1e293b', fontWeight: '500' },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 11, fontWeight: 'bold' },
  logoutBtn: { margin: 20, padding: 16, alignItems: 'center' },
  logoutText: { color: '#ef4444', fontWeight: '600' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});

export default StaffDashboardScreen;
