import { useState, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';

const useSocket = (url, eventName, handleData, query, token) => {
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState('');
  const socketRef = useRef(null);

  const handleConnected = () => {
    setIsConnected(true);
  };

  const handleError = () => {
    setError(`err || Failed to connect socket on ${url}`);
  };

  const disconnectSocket = () => {

    if (socketRef.current) {
      socketRef.current.close();
    }
  };

  const connectSocket = () => {
    disconnectSocket();
    if (socketRef.current) {
      socketRef.current.connect();
    }
  };

  const handleDisconnect = (reason) => {
    setIsConnected(false);
    if (reason === 'io server disconnect') {
      connectSocket();
    }
  };

  const startConnection = () => {
    try {
      const newSocket = io(url, {
        transports: ['websocket'],       // prevent polling fallback issues
        forceNew: true,                  // always create a fresh connection
        reconnection: true,              // retry if failed
        reconnectionAttempts: 3,  // 3 retry
        reconnectionDelay: 1000,         // wait before retry (1s)
        reconnectionDelayMax: 5000,      // max retry delay
        timeout: 20000,
        auth: {
          token
        },
        extraHeaders: token ? { 'access-token': token } : {},
        query,
      });

      newSocket.on('connect', handleConnected);
      newSocket.on(eventName, handleData);
      newSocket.on('connect_error', handleError);
      newSocket.on('disconnect', handleDisconnect);

      socketRef.current = newSocket;
      window.privateSocket = newSocket;
    } catch (er) {
      toast.error(`Unable to connect ${url}, ${er?.message}`);
    }
  };

  useEffect(() => {
    if (token) {
      disconnectSocket();
      startConnection();
    } else {
      disconnectSocket();
    }
    return () => {
      disconnectSocket();
    };
  }, [token, JSON.stringify(query)]);

  // Disconnect socket on pagehide to enable bfcache
  useEffect(() => {
    const handlePageHide = () => {
      disconnectSocket();
    };
    window.addEventListener('pagehide', handlePageHide);
    return () => window.removeEventListener('pagehide', handlePageHide);
  }, []);

  const sendMessage = (message) => {
    if (isConnected) {
      socketRef.current.send(JSON.stringify(message));
    } else {
      setError('Socket not connected. Message not sent:', message);
    }
  };
  const emitEvent = (event, payload) => {
    if (isConnected && socketRef.current) {
      socketRef.current.emit(event, payload, () => { });
    } else {
      setError(`Socket not connected. Event "${event}" not emitted.`);
    }
  };

  return {
    socket: socketRef.current,
    isConnected,
    sendMessage,
    error,
    connectSocket,
    disconnectSocket,
    emitEvent,
  };
};

export default useSocket;
