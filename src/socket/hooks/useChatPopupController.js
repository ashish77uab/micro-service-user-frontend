
import { useEffect, useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAccessToken } from "../../network/storageUtils";
import useSocket from "./useMySocket";
import Config from "../config";
import { fetchLiveChats } from "../../redux/thunk/general.thunk";
import { addNewChatMessage } from "../../redux/slices/general.slice";

const useChatPopupController = () => {
  const dispatch = useDispatch();
  const [message, setMessage] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const { liveChats, liveChatsLoading } = useSelector((state) => state.general);
  const { userData } = useSelector((state) => state.auth);
  const { selectedleagueId } = useSelector((state) => state.matches);

  const token = getAccessToken();
  const [isSending, setIsSending] = useState(false);

  const handleMessageReceived = useCallback((data) => {
    const messageData = data.data || data;
    const newMessage = {
      id: messageData.id || Date.now().toString(),
      messageId: messageData.messageId || messageData.id,
      userId: messageData.userId,
      message: messageData.message,
      messageType: messageData.messageType || "MESSAGE",
      createdAt: messageData.createdAt || new Date().toISOString(),
      groupId: messageData.groupId,
      user: {
        username: messageData.username || messageData.user?.username
      }
    };

    // Add to Redux store
    dispatch(addNewChatMessage(newMessage));
  }, [dispatch]);
  const leagueId = selectedleagueId
  const {
    socket: socketRef,
    isConnected,
    emitEvent,
    error: socketError,
  } = useSocket(
    Config.Socket_URL,
    "/user-chat/liveUserChat",
    handleMessageReceived,
    { leagueId },
    token
  );

  const loadMoreChats = useCallback(async () => {
    if (
      !selectedleagueId ||
      isLoadingMore ||
      !liveChats.pagination.hasMore ||
      liveChatsLoading
    ) {
      return;
    }

    setIsLoadingMore(true);
    try {
      const nextPage = currentPage + 1;
      await dispatch(fetchLiveChats({
        leagueId: selectedleagueId,
        page: nextPage,
        perPage: 15
      })).unwrap();
      setCurrentPage(nextPage);
    } catch (error) {
      console.error("❌ Error loading more chats:", error);
    } finally {
      setIsLoadingMore(false);
    }
  }, [
    selectedleagueId,
    currentPage,
    isLoadingMore,
    liveChats.pagination.hasMore,
    liveChatsLoading,
    dispatch
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedleagueId]);

  useEffect(() => {
    if (socketError) {
      console.error("❌ Socket Error:", socketError);
    }
  }, [socketError]);

  const sendMessage = async () => {
    if (!message.trim() || !socketRef || !isConnected) {
      console.warn("⚠️ Cannot send message");
      return;
    }

    setIsSending(true);
    try {
      emitEvent("/user-chat/send-message", {
        messageType: "MESSAGE",
        message: message.trim(),
        // chatLeagueId:selectedleagueId
      });
      setMessage("");
    } catch (error) {
      console.error("❌ Error sending message:", error);
    } finally {
      setIsSending(false);
    }
  };

  return {
    // showChat,
    // setShowChat,
    groupChats: liveChats.chatDetails || [],
    isSending,
    userId: userData?.id,
    token,
    message,
    setMessage,
    sendMessage,
    isConnected,
    isAuthenticated: isConnected,
    loadMoreChats,
    isLoadingMore,
    hasMoreChats: liveChats.pagination.hasMore,
    pagination: liveChats.pagination,
  };
};

export default useChatPopupController;
``