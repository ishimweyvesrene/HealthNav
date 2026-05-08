import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { ChevronLeft, ClipboardList, Filter, Calendar } from 'lucide-react-native';
import api from '../../services/api';

const AuditLogsScreen = ({ navigation }) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await api.get('/admin/audit-logs');
      setLogs(response.data.reverse()); // Show newest first
    } catch (error) {
      console.error('Failed to fetch logs');
    } finally {
      setLoading(false);
    }
  };

  const getActionColor = (type) => {
    if (type.contains('UPDATE') || type.contains('TOGGLE')) return '#2563eb';
    if (type.contains('INTERRUPTION') || type.contains('FAILED')) return '#ef4444';
    if (type.contains('SUCCESS')) return '#059669';
    return '#64748b';
  };

  const renderLogItem = ({ item }) => (
    <View style={styles.logCard}>
      <View style={[styles.typeIndicator, { backgroundColor: getActionColor(item.actionType) }]} />
      <View style={styles.logContent}>
        <View style={styles.logHeader}>
          <Text style={styles.actionType}>{item.actionType.replace('_', ' ')}</Text>
          <Text style={styles.logTime}>
            {new Date(item.createdAt).toLocaleDateString()} {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
        <Text style={styles.description}>{item.description}</Text>
        <View style={styles.logFooter}>
          <Text style={styles.metaText}>By: {item.performedBy || 'System'}</Text>
          <Text style={styles.metaText}>IP: {item.ipAddress || 'Internal'}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.title}>Audit Logs</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <Filter size={20} color="#64748b" />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      ) : (
        <FlatList
          data={logs}
          renderItem={renderLogItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.empty}>
              <ClipboardList size={48} color="#cbd5e1" />
              <Text style={styles.emptyText}>No activity logs found</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { padding: 24, paddingTop: 60, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backBtn: { padding: 4 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  filterBtn: { padding: 8 },
  list: { padding: 16 },
  logCard: { backgroundColor: '#fff', borderRadius: 12, marginBottom: 12, flexDirection: 'row', overflow: 'hidden', borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  typeIndicator: { width: 4 },
  logContent: { flex: 1, padding: 16 },
  logHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  actionType: { fontSize: 12, fontWeight: 'bold', color: '#1e293b', textTransform: 'uppercase' },
  logTime: { fontSize: 11, color: '#94a3b8' },
  description: { fontSize: 14, color: '#475569', marginBottom: 12, lineHeight: 20 },
  logFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  metaText: { fontSize: 11, color: '#94a3b8' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty: { alignItems: 'center', marginTop: 100 },
  emptyText: { marginTop: 16, color: '#94a3b8', fontSize: 16 }
});

export default AuditLogsScreen;
