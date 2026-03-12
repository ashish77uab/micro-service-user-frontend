import React, { useState, useRef } from "react";
import NavSection from "../../components/sidebar/NavBar";
import GearIcn from "../../assets/icons/components/GearIcn";
import ShieldIcon from "../../assets/icons/components/ShieldIcon";
import LockIcon from "../../assets/icons/components/LockIcon";
import GeneralSettings from "./GeneralSettings";
import UpdatePassword from "./UpdatePassword";
import KYC from "./KYC";
import { Pencil, User } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { uploadProfile } from "../../redux/thunk/auth.thunk";
import { useNavigate } from "react-router-dom";
import { CustomProfilePage } from "../../components/common/CustomProfilePage/CustomProfilePage";

const TAB_KEYS = {
  GENERAL: "general",
  PASSWORD: "password",
  KYC: "kyc",
  LOGOUT: "logout",
};

const Profile = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(TAB_KEYS.GENERAL);
  const { isLoggedIn, userData, uploadProfilePicLoading } = useSelector(
    (state) => state.auth
  );

  const ProfileItems = [
    {
      label: t("profile.generalSettings"),
      icon: (
        <GearIcn className="w-6 h-6 max-lg:w-4 max-lg:h-4 group-hover:fill-white" />
      ),
      key: TAB_KEYS.GENERAL,
    },
    {
      label: t("profile.ChangePassword"),
      icon: (
        <LockIcon className="w-6 h-6 max-lg:w-4 max-lg:h-4 group-hover:fill-white" />
      ),
      key: TAB_KEYS.PASSWORD,
    },
    {
      label: t("profile.KYC"),
      icon: (
        <ShieldIcon className="w-6 h-6 max-lg:w-4 max-lg:h-4 group-hover:fill-white" />
      ),
      key: TAB_KEYS.KYC,
    },
  ];

  const handleTabClick = (key) => {
    setActiveTab(key);
  };

  const handleEditClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];
    if (!validTypes.includes(file.type)) {
      toast.error("Please select a valid image file (JPEG, PNG, GIF, or WebP)");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      await dispatch(uploadProfile({ formData })).unwrap();

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case TAB_KEYS.GENERAL:
        return <GeneralSettings />;
      case TAB_KEYS.PASSWORD:
        return <UpdatePassword />;
      case TAB_KEYS.KYC:
        return <KYC />;
      case TAB_KEYS.LOGOUT:
        return <></>;
      default:
        return <GeneralSettings />;
    }
  };

  if (!isLoggedIn) {
    navigate("/?type=login");
  }
  return (
    <div className="min-h-screen bg-profile-pages p-4">
      <CustomProfilePage
        activeTab={activeTab}
        title="Profile"
        handleSetActiveTab={setActiveTab}
        isLoading={false}
        isShowTabs={false}
        sideBarChildren={
          <div className="flex gap-8 py-4 max-lg:flex-col">
            <div className="w-md p-4  lg:h-screen h-auto max-lg:w-full">
              <div className="flex flex-col items-center gap-3 pb-5">
                <div className="relative">
                 {userData?.imageUrl ?  <img
                    src={
                       `${userData.imageUrl}?t=${new Date().getTime()}`
                        
                    }
                    alt="Profile avatar"
                    className="h-[98px] w-[98px] rounded-full border-2 p-1 border-[#35C5CD] object-cover"
                  /> : <User className="h-[98px] w-[98px] rounded-full border-2 p-1 border-[#35C5CD] object-cover" />}

                  {/* Hidden file input */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                    aria-label="Upload profile picture"
                  />

                  {/* Edit button */}
                  <button
                    type="button"
                    onClick={handleEditClick}
                    disabled={uploadProfilePicLoading}
                    aria-label="Edit profile picture"
                    className="absolute cursor-pointer right-0 top-0 -mr-1 -mb-1 h-7 w-7 rounded-full bg-gray-to-white-900 text-background grid place-items-center shadow hover:bg-gray-to-white-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploadProfilePicLoading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Pencil className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="text-sm font-medium text-gray-to-white-900">
                  {userData?.username?.charAt(0).toUpperCase() +
                    userData?.username?.slice(1)}
                </p>
              </div>

              <div className="rounded-lg">
                <NavSection
                  title="hidden"
                  className="!mb-0"
                  NavLinkWrapper="gap-1"
                  NavLinkClass="!px-3.5 !py-2"
                  labelClass=""
                  items={ProfileItems.map((it) => ({
                    ...it,
                    active: activeTab === it.key,
                    onClick: () => handleTabClick(it.key),
                  }))}
                />
              </div>
            </div>
          </div>
        }
      >
        {renderTabContent()}
      </CustomProfilePage>
    </div>
  );
};

export default Profile;
