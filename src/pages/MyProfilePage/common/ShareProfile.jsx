import { Award, Copy, DollarSign, Download, Trophy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import CustomModalDialog from "../../../components/common/CustomModalDialog/CustomModalDialog";
import CustomButton from "../../../components/common/CustomButton/CustomButton";
import * as htmlToImage from "html-to-image";
import toast from "react-hot-toast";
import CopyToClipboard from "react-copy-to-clipboard";
import { useSelector } from "react-redux";
const { VITE_APP_FRNTEND_URL } = import.meta.env;

export const ShareProfileModal = ({
  isOpen,
  onOpenChange,
  userData,
  stats,
  isPublicProfile,
  handleToggleAutoAccept,
}) => {
  const [showVisibilityPrompt, setShowVisibilityPrompt] = useState(
    !isPublicProfile
  );
  const shareRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);


  const { siteDetails } = useSelector((state) => state.general);


  const encodedId = btoa(userData?.id.toString());
  const url = `${VITE_APP_FRNTEND_URL}my-profile/user/${encodedId || ""}`;
  // const url = "checking";

  // const handleCopyCode = async () => {
  //   try {
  //     if (navigator?.clipboard?.writeText) {
  //       await navigator.clipboard.writeText(url);
  //     } else {
  //       const textArea = document.createElement('textarea');
  //       textArea.value = url.toString();
  //       document.body.appendChild(textArea);
  //       textArea.select();
  //       document.execCommand('copy');
  //       document.body.removeChild(textArea);
  //     }
  //     setCopied(true);
  //     setTimeout(() => setCopied(false), 2000);
  //   } catch (err) {
  //     console.error('Copy failed:', err);
  //   }
  // };

  const handleSave = async () => {
    if (!shareRef.current) return;

    setSaving(true);

    try {
      const dataUrl = await htmlToImage.toPng(shareRef.current, {
        backgroundColor: "#ffffff",
        pixelRatio: 2,
      });

      const link = document.createElement("a");
      link.download = `lineup-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

      toast.success("Lineup saved successfully!");
    } catch (err) {
      console.error("html-to-image error:", err);
      toast.error("Failed to save lineup. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleEnableSharing = () => {
    handleToggleAutoAccept();
    setShowVisibilityPrompt(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
    setTimeout(() => {
      setShowVisibilityPrompt(!isPublicProfile);
    }, 300);
  };

  useEffect(() => {
    setShowVisibilityPrompt(!isPublicProfile);
  }, [isPublicProfile]);

  const visibilityPromptContent = (
    <div className="py-8 px-6">
      <div className="flex flex-col items-center text-center max-w-md mx-auto">
        <p className="text-gray-600 text-base mb-8 leading-relaxed">
          Your profile is currently set to private. Make it public to enable
          sharing.
        </p>

        <div className="w-full space-y-3">
          <CustomButton
            onClick={handleEnableSharing}
            className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold py-3 px-6 rounded-lg transition-colors cursor-pointer"
          >
            Enable Sharing
          </CustomButton>

          <CustomButton
            onClick={handleCancel}
            className="w-full bg-transparent hover:bg-gray-100 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </CustomButton>
        </div>
      </div>
    </div>
  );

  const shareContent = !stats ? (
    <div className="py-12 text-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
          <Trophy className="text-gray-400" size={32} />
        </div>
        <p className="text-gray-600 text-lg font-medium">No data found</p>
        <p className="text-gray-500 text-sm max-w-xs">
          Your stats will appear here once you start playing and winning games!
        </p>
      </div>
    </div>
  ) : (
    <div className="py-6 " ref={shareRef}>
      <div className="bg-gradient-to-br from-[#35C5CD] to-[#2BA5AD] rounded-2xl p-8 text-white text-center shadow-lg">
        <div className="flex justify-center mb-4">
          <div className="relative">
            <img
              src={siteDetails?.logo ?? "/assets/images/png/userPic.png"}
              alt="Profile"
              className="h-20 w-20 rounded-full border-4 border-white object-cover shadow-md"
            />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-1">
          {userData?.username || "yogi77uab"}
        </h2>
        <p className="text-white/90 text-sm mb-6">
          Member since {userData?.joinDate || "August 2025"}
        </p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-colors">
            <div className="flex justify-center mb-2">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Trophy className="text-white" size={20} />
              </div>
            </div>
            <div className="text-2xl font-bold">{stats?.totalWins || "0"}</div>
            <div className="text-xs text-white/80 font-medium">Wins</div>
          </div>

          <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-colors">
            <div className="flex justify-center mb-2">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <DollarSign className="text-white" size={20} />
              </div>
            </div>
            <div className="text-2xl font-bold">
              ${stats?.totalWonAmount || "0"}
            </div>
            <div className="text-xs text-white/80 font-medium">Total won</div>
          </div>

          <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-colors">
            <div className="flex justify-center mb-2">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Award className="text-white" size={20} />
              </div>
            </div>
            <div className="text-2xl font-bold">
              ${stats?.maxWonAmount || "0"}
            </div>
            <div className="text-xs text-white/80 font-medium">Top win</div>
          </div>
        </div>

        <p className="text-sm text-white/85 mb-6 leading-relaxed">
          Your top players and winning stats will be shown here once you place a
          lineup!
        </p>

        {/* <div className="flex items-center justify-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
            <span className="text-[#35C5CD] font-bold text-xl">P</span>
          </div>
          <span className="text-xl font-bold tracking-wide">PRIZEPICKS</span>
        </div> */}
      </div>

      <div className="flex justify-center gap-8 mt-8">
        <CopyToClipboard
          text={url}
          onCopy={() => {
            setCopied(true);
            toast.success("Link copied!");
            setTimeout(() => setCopied(false), 2000);
          }}
        >
          <CustomButton className="flex flex-col items-center gap-2 text-gray-700 hover:text-[#35C5CD] transition-colors group">
            <div
              className={`w-14 cursor-pointer h-14 rounded-full flex items-center justify-center transition-all ${copied
                ? "bg-gray-100 border-2 border-gray-200"
                : "bg-gray-100 hover:bg-[#35C5CD]/10 border-2 border-gray-200 hover:border-[#35C5CD]"
                }`}
            >
              <Copy
                size={22}
                className={
                  copied
                    ? "text-gray-600"
                    : "text-gray-600 group-hover:text-[#35C5CD]"
                }
              />
            </div>
            <span className="text-sm text-gray-to-white-700 font-semibold">
              {copied ? "Copied!" : "Copy link"}
            </span>
          </CustomButton>
        </CopyToClipboard>

        <CustomButton
          onClick={handleSave}
          disabled={saving}
          className="flex flex-col items-center gap-2 text-gray-700 hover:text-[#35C5CD] transition-colors group"
        >
          <div className="w-14 cursor-pointer h-14 bg-gray-100 hover:bg-[#35C5CD]/10 border-2 border-gray-200 hover:border-[#35C5CD] rounded-full flex items-center justify-center transition-all group-hover:scale-105">
            <Download
              size={22}
              className="text-gray-600 group-hover:text-[#35C5CD]"
            />
          </div>
          <span className="text-sm text-gray-to-white-700 font-semibold">Save</span>
        </CustomButton>
      </div>
    </div>
  );
  const modalBodyContent = showVisibilityPrompt
    ? visibilityPromptContent
    : shareContent;
  return (
    <CustomModalDialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      modalHeaderTitle="Share Profile"
      modalBodyContent={modalBodyContent}
      scrollBehavior="inside"
      hideCloseButton={false}
      placement="center"
      classModalBase="!max-w-[500px] !border !border-none !rounded-xl "
      classModalBackdrop="!bg-black/60"
      classModalHeaderTitle="!text-gray-to-white-900 !text-2xl !font-bold"
      classModalBodyWrapper="!overflow-y-auto"
      classCloseBtn="!absolute !top-4 !right-4 !text-gray-400 hover:!text-gray-600"
      classCloseIcon="!w-3 !h-3 !text-gray-400"
      preventCloseOnOutsideClick={true}
    />
  );
};
