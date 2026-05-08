import SockJS from 'sockjs-client';
import { over } from 'stompjs';

let stompClient = null;

export const connectSocket = (facilityId, onMessageReceived) => {
    const socket = new SockJS('http://10.0.2.2:8080/ws-chat');
    stompClient = over(socket);

    stompClient.connect({}, () => {
        stompClient.subscribe(`/topic/chat/${facilityId}`, (payload) => {
            const message = JSON.parse(payload.body);
            onMessageReceived(message);
        });
    }, (error) => {
        console.error('Socket Error:', error);
    });
};

export const sendMessage = (facilityId, messageData) => {
    if (stompClient && stompClient.connected) {
        stompClient.send(`/app/send/${facilityId}`, {}, JSON.stringify(messageData));
    }
};

export const disconnectSocket = () => {
    if (stompClient) {
        stompClient.disconnect();
    }
};
