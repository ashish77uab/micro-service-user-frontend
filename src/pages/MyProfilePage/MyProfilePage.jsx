import React, { useEffect, useState } from "react";
import { CustomProfilePage } from "../../components/common/CustomProfilePage/CustomProfilePage";
import { MyProfileSidebar, StatsContent } from "./common/MyProfileSidebar";
import { useDispatch, useSelector } from "react-redux";
import { myProfileStatsThunk } from "../../redux/thunk/general.thunk";
import { useParams } from "react-router-dom";

export default function MyProfilePage() {
  const { encodedId } = useParams();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("stats");
  const { userData } = useSelector((state) => state.auth);
  const { myProfileStats, myProfileStatsLoading, isAccountInPrivate } =
    useSelector((state) => state.general);
  useEffect(() => {
    if (encodedId) {
      const userId = parseInt(atob(encodedId), 10);
      dispatch(myProfileStatsThunk(userId));
    } else {
      dispatch(myProfileStatsThunk());
    }
  }, [encodedId, dispatch]);

  return (
    <div className="min-h-screen  p-4">
      {isAccountInPrivate ? (
        <p className="text-center text-red-500">
          User profile is private, not allowed to view thier profile!
        </p>
      ) : (
        <CustomProfilePage
          activeTab={activeTab}
          title="My Profile"
          handleSetActiveTab={setActiveTab}
          isLoading={false}
          isShowTabs={true}
          tabsLable={[
            { value: "stats", label: "Stats" },
            { value: "open", label: "Open Lineups" },
          ]}
          sideBarChildren={
            <MyProfileSidebar
              encodedId={encodedId}
              isPublicProfile={userData?.isPublicProfile}
              myProfileStats={myProfileStats}
              myProfileStatsLoading={myProfileStatsLoading}
            />
          }
        >
          {activeTab === "stats" && (
            <StatsContent
              myProfileStats={myProfileStats}
              myProfileStatsLoading={myProfileStatsLoading}
            />
          )}
          {activeTab === "open" && (
            <div className="text-center py-12 text-gray-500">
              Open Lineups content goes here
            </div>
          )}
        </CustomProfilePage>
      )}
    </div>
  );
}
