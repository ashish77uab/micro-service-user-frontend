
"use client";
import ChatWrapper from "./ChatWrapper";
import CustomTextarea from "../../common/CustomTextarea/CustomTextarea";
import SettingsIcn from "../../../assets/icons/components/SettingsIcn";
import RedirectIcn from "../../../assets/icons/components/RedirectIcn";
import CrossIcn from "../../../assets/icons/components/CrossIcn";
import DateSeparator from "./DateSeperator";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { resetLiveChats } from "../../../redux/slices/general.slice";
import { fetchLiveChats } from "../../../redux/thunk/general.thunk";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import useChatPopupController from "../../../socket/hooks/useChatPopupController";
// import { resetLiveChats } from "../../../redux/slices/general.slice";
// import { fetchLiveChats } from "../../../redux/thunk/general.thunk";

const groupMessagesByDate = (messages) => {
  if (!Array.isArray(messages) || messages.length === 0) {
    return [];
  }

  const grouped = [];
  let currentDate = null;

  messages.forEach((chat, index) => {
    const messageDate = new Date(chat?.createdAt);
    const messageDateString = messageDate.toDateString();

    if (currentDate !== messageDateString) {
      currentDate = messageDateString;
      grouped.push({
        type: "date-separator",
        date: chat?.createdAt,
        id: `date-${messageDateString}`,
      });
    }

    grouped.push({
      type: "message",
      ...chat,
      originalIndex: index,
    });
  });

  return grouped;
};

const ChatSection = React.memo(({
  // userId,
  handleChatSetting,
  handleChatMode,
  // groupChats,
  // sendMessage,
  // message,
  // setMessage,
  // loadMoreChats,
  // isLoadingMore,
  // hasMoreChats,
  setShowChat
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const [isFullScreen, setIsFullScreen] = useState(false);
  const { t } = useTranslation();
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const [shouldAutoScroll, setShouldAutoScroll] = useState(true);
  const { selectedleagueId } = useSelector((state) => state.matches);
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { leagues } = useSelector((state) => state.leagues);

  const {
    // showChat,
    // setShowChat,
    groupChats,
    userId,
    message,
    setMessage,
    sendMessage,
    // isSending,
    loadMoreChats,
    isLoadingMore,
    hasMoreChats,
  } = useChatPopupController();

  const previousScrollHeight = useRef(0);
  const handleSendMessage = useCallback(async () => {
    if (!message.trim()) {
      return;
    }
    if (!isLoggedIn) {
      toast.error("Please log in to send a message.");
      setShowChat(false);
      navigate("/?type=login");
      return;
    }
    try {
      await sendMessage();
    } catch (error) {
      console.error('❌ Error sending message:', error);
      toast.error("Failed to send message");
    }
  }, [sendMessage, message, isLoggedIn, setShowChat, navigate]);


  const handleKeyPress = useCallback((e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  }, [sendMessage]);

  // Auto scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current && shouldAutoScroll) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [groupChats, shouldAutoScroll]);

  // Handle scroll for pagination
  const handleScroll = useCallback(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    const { scrollTop, scrollHeight, clientHeight } = container;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
    setShouldAutoScroll(isAtBottom);

    // Load more when scrolled to top (increased threshold)

    if (scrollTop < 200 && hasMoreChats && !isLoadingMore) {
      previousScrollHeight.current = scrollHeight;
      loadMoreChats();
    }
  }, [hasMoreChats, isLoadingMore, loadMoreChats]);

  // Maintain scroll position after loading old messages
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container && previousScrollHeight.current > 0) {
      const newScrollHeight = container.scrollHeight;
      const scrollDiff = newScrollHeight - previousScrollHeight.current;
      if (scrollDiff > 0) {
        container.scrollTop = scrollDiff;
        previousScrollHeight.current = 0;
      }
    }
  }, [groupChats.length]);

  const groupedMessages = useMemo(() => {
    return groupMessagesByDate(groupChats);
  }, [groupChats]);

  const isMessageEmpty = useMemo(() => {
    return !message || message.trim().length === 0;
  }, [message]);

  const handleCloseChatMode = useCallback(() => {
    handleChatMode(false);
  }, [handleChatMode]);

  const toggleFullScreen = useCallback(() => {
    setIsFullScreen(prev => !prev);
  }, []);
  useEffect(() => {
    if (selectedleagueId) {
      dispatch(resetLiveChats());
      dispatch(fetchLiveChats({
        leagueId: selectedleagueId,
        page: 1,
        limit: 15
      }));
    }
  }, [selectedleagueId, dispatch]);

  const getLeagueName=useMemo(()=>{
   return leagues?.fantasyLeagues?.find(c=>c.id == selectedleagueId)?.name
  },[leagues,selectedleagueId])
  return (
    <div
      className={`text-foreground bg-card z-40 flex flex-col transition-all duration-300 ${isFullScreen
        ? "fixed rounded-none inset-0 w-full h-full z-[5000] px-[25rem]"
        : "max-w-[var(--ChatWidth)] rounded-2xl shadow-md w-full h-full max-h-[75vh] fixed md:right-11.5 max-md:right-5 max-2xl:right-7 right-0  top-[calc(var(--headerHeight))] md:top-[calc(var(--headerHeight)_+_1.25rem)]"
        }`}
    >
      {/* Header */}
      <div
        className={`bg-primary ${isFullScreen ? "" : "rounded-t-2xl"
          } min-h-9 w-full px-4 py-1.5 flex items-center justify-between`}
      >
       <div>
       <h4 className="font-medium text-md text-foreground">
          {t("chatSection.chat")}
        </h4>
        <h4 className="font-medium text-[14px] text-foreground">
           {getLeagueName}
        </h4>
       </div>
        
        <div className="flex items-center gap-2.5">
          <span onClick={handleChatSetting} className="cursor-pointer">
            <SettingsIcn />
          </span>
          <span onClick={toggleFullScreen} className="cursor-pointer">
            <RedirectIcn />
          </span>
          <span className="cursor-pointer" onClick={handleCloseChatMode}>
            <CrossIcn />
          </span>
        </div>
      </div>

      {/* Chat Messages */}
      <div
        ref={messagesContainerRef}
        onScroll={handleScroll}
        className="px-3 py-4.25 flex-1 w-full overflow-y-auto"
      >
        {/* Loading More Indicator at Top */}
        {isLoadingMore && (
          <div className="flex justify-center py-2">
            <Loader2 className="animate-spin text-primary" size={20} />
          </div>
        )}

        {/* Load More Button */}
        {hasMoreChats && !isLoadingMore && groupChats.length > 0 && (
          <div className="flex justify-center py-2">
            <button
              onClick={loadMoreChats}
              className="text-sm text-primary hover:underline focus:outline-none"
            >
              Load previous messages
            </button>
          </div>
        )}

        {Array.isArray(groupChats) && groupChats.length > 0 ? (
          groupedMessages && groupedMessages.length > 0 && groupedMessages.map((item) => {
            if (item.type === "date-separator") {
              return <DateSeparator key={item.id} date={item.date} />;
            } else {
              return (
                <div
                  key={item?.id || item?.messageId || item.originalIndex}
                  className={`flex ${userId == item.userId ? "justify-end" : "justify-start"
                    }`}
                >
                  <ChatWrapper
                    isFullScreen={isFullScreen}
                    userId={userId}
                    time={item?.createdAt}
                    description={item?.message}
                    userName={item?.user?.username}
                  />
                </div>
              );
            }
          })
        ) : (
          <div className="text-center text-gray-500 mt-8">
            {Array.isArray(groupChats)
              ? "No messages yet. Start a conversation!"
              : "Loading messages..."}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div
        className={`${isFullScreen ? "md:w-[98%] w-[94%]" : "w-[91%] "
          } m-3 p-2 py-0.75 rounded-[0.625rem] flex items-center gap-2 bg-ChatTextareaBg`}
      >
        <div className="flex-1">
          <CustomTextarea
            message={message}
            setMessage={setMessage}
            onKeyPress={handleKeyPress}
            className="w-full text-sm text-foreground caret-foreground"
            placeholder={t("placeholders.typeAmessage")}
          />
        </div>
        <button
          disabled={isMessageEmpty}
          onClick={handleSendMessage}
          className={`p-0.75 w-7.5 h-7.5 rounded-[0.25rem] flex items-center justify-center transition-colors ${isMessageEmpty
            ? "bg-white cursor-not-allowed opacity-50"
            : "bg-primary cursor-pointer hover:bg-opacity-80"
            }`}
        >
          <Send
            size={16}
            fill={isMessageEmpty ? "#9CA3AF" : "white"}
            color={isMessageEmpty ? "#9CA3AF" : "white"}
          />
        </button>
      </div>
    </div>
  );
});

ChatSection.displayName = 'ChatSection';
export default ChatSection;