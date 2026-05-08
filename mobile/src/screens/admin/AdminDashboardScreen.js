import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Settings, Users, Building2, ClipboardList, TrendingUp, Shield } from 'lucide-react-native';

const AdminDashboardScreen = ({ navigation }) => {
  const adminActions = [
    { title: 'Facility Management', icon: Building2, color: '#2563eb', route: 'FacilityManagement', sub: 'Add or edit healthcare facilities' },
    { title: 'Algorithm Config', icon: TrendingUp, color: '#059669', route: 'AlgorithmConfig', sub: 'Adjust scoring weights' },
    { title: 'User Accounts', icon: Users, color: '#7c3aed', route: 'UserManagement', sub: 'Manage staff and admin users' },
    { title: 'System Audit Logs', icon: ClipboardList, color: '#4b5563', route: 'AuditLogs', sub: 'View all system activities' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Shield size={14} color="#fff" />
          <Text style={styles.badgeText}>System Administrator</Text>
        </View>
        <Text style={styles.title}>Control Center</Text>
        <Text style={styles.subtitle}>Manage HealthNav Platform</Text>
      </View>

      <View style={styles.grid}>
        {adminActions.map((action, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => navigation.navigate(action.route)}
          >
            <View style={[styles.iconContainer, { backgroundColor: action.color + '15' }]}>
              <action.icon size={24} color={action.color} />
            </View>
            <Text style={styles.cardTitle}>{action.title}</Text>
            <Text style={styles.cardSub}>{action.sub}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Platform Overview</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>42</Text>
            <Text style={styles.statLab}>Facilities</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>128</Text>
            <Text style={styles.statLab}>Staff</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>1.2k</Text>
            <Text style={styles.statLab}>Bookings</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.logoutText}>Exit Admin Panel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { padding: 30, paddingTop: 60, backgroundColor: '#fff' },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 12
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold', marginLeft: 6, textTransform: 'uppercase' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1e293b' },
  subtitle: { fontSize: 16, color: '#64748b', marginTop: 4 },
  grid: { padding: 20, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10
  },
  iconContainer: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
  cardSub: { fontSize: 12, color: '#94a3b8', marginTop: 4 },
  statsSection: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b', marginBottom: 16 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { backgroundColor: '#fff', padding: 16, borderRadius: 16, width: '30%', alignItems: 'center' },
  statVal: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  statLab: { fontSize: 12, color: '#64748b', marginTop: 2 },
  logoutBtn: { margin: 30, padding: 16, alignItems: 'center' },
  logoutText: { color: '#ef4444', fontWeight: '600' }
});

export default AdminDashboardScreen;
