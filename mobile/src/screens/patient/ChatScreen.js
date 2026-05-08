import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Send, User, ChevronLeft } from 'lucide-react-native';
import { connectSocket, sendMessage, disconnectSocket } from '../../services/socketService';
import api from '../../services/api';

const ChatScreen = ({ route, navigation }) => {
  const { facilityId, facilityName } = route.params;
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef(null);

  useEffect(() => {
    // 1. Fetch Chat History
    const fetchHistory = async () => {
      try {
        const response = await api.get(`/chat/${facilityId}/messages`);
        setMessages(response.data);
      } catch (error) {
        console.error('Failed to fetch history:', error);
      }
    };
    fetchHistory();

    // 2. Connect to WebSocket
    connectSocket(facilityId, (newMessage) => {
      setMessages((prev) => [...prev, newMessage]);
    });

    return () => disconnectSocket();
  }, [facilityId]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const messageData = {
      facilityId,
      senderRole: 'PATIENT',
      senderName: 'Patient',
      message: inputText.trim(),
    };

    sendMessage(facilityId, messageData);
    setInputText('');
  };

  const renderItem = ({ item }) => {
    const isPatient = item.senderRole === 'PATIENT';
    return (
      <View style={[styles.messageBubble, isPatient ? styles.patientBubble : styles.staffBubble]}>
        {!isPatient && <Text style={styles.senderName}>{facilityName}</Text>}
        <Text style={[styles.messageText, isPatient ? styles.patientText : styles.staffText]}>
          {item.message}
        </Text>
        <Text style={styles.timestamp}>
          {new Date(item.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1e293b" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <View style={styles.avatar}>
            <User size={20} color="#2563eb" />
          </View>
          <View>
            <Text style={styles.headerTitle}>{facilityName}</Text>
            <Text style={styles.headerStatus}>Online | Typically replies in 5m</Text>
          </View>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item, index) => item.id || index.toString()}
        contentContainerStyle={styles.listContent}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="Type your message..."
          value={inputText}
          onChangeText={setInputText}
          multiline
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Send size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0'
  },
  headerInfo: { flexDirection: 'row', alignItems: 'center', marginLeft: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#eff6ff', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
  headerStatus: { fontSize: 11, color: '#059669', fontWeight: '500' },
  listContent: { padding: 20 },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  patientBubble: { alignSelf: 'flex-end', backgroundColor: '#2563eb', borderBottomRightRadius: 4 },
  staffBubble: { alignSelf: 'flex-start', backgroundColor: '#fff', borderBottomLeftRadius: 4 },
  messageText: { fontSize: 15, lineHeight: 20 },
  patientText: { color: '#fff' },
  staffText: { color: '#1e293b' },
  senderName: { fontSize: 10, fontWeight: 'bold', color: '#64748b', marginBottom: 4, textTransform: 'uppercase' },
  timestamp: { fontSize: 9, color: 'rgba(0,0,0,0.4)', alignSelf: 'flex-end', marginTop: 4 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0'
  },
  input: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 12,
    fontSize: 15,
    maxHeight: 100
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center'
  }
});

export default ChatScreen;
