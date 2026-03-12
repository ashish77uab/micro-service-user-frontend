import { memo, Suspense, useCallback, useState } from "react";
import { Outlet, useNavigation } from "react-router-dom";
import Header from "../components/header/Header";
import ChatSection from "../components/Auth/Chat/ChatSection";
import ChatSettings from "../components/Auth/Chat/ChatSettings";
import Loading from "../components/common/Loading";
import NewFooter from "../components/footer/NewFooter";
import ModernFooter from "../components/footer/ModernFooter";
import ScrollToTop from "../components/common/ScrollToTop/ScrollToTop";

const MainLayout = () => {
  const navigation = useNavigation();
  const [showChat, setShowChat] = useState(false);
  const [settingModal, setSettingModal] = useState(false);

  const toggleChat = () => {
    setShowChat(!showChat);
  };

  const handleChatSetting = useCallback(() => {
    setSettingModal((prev) => !prev);
  }, []);

  return (
    <>
      <ScrollToTop />
      <div className="flex flex-col">
        <Header handleChatMode={toggleChat} />
        <main className="flex-1 overflow-y-auto">
          <Suspense fallback={<Loading />}>
            {navigation.state == "loading" ? <Loading /> : <Outlet />}
          </Suspense>
          {/* <NewFooter /> */}
          <ModernFooter />
        </main>

        {showChat && (
          <ChatSection
            toggleChat={toggleChat}
            handleChatMode={setShowChat}
            setShowChat={setShowChat}
            handleChatSetting={handleChatSetting}
          />
        )}
        {settingModal ? (
          <div className="fixed inset-0 z-[9999] flex  justify-center">
            <ChatSettings handleChatSetting={handleChatSetting} />
          </div>
        ) : null}
      </div>

    </>
  );
};

export default memo(MainLayout);
