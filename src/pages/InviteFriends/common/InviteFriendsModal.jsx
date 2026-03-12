import React, { useMemo, useState } from "react";
import { Mail, QrCode, Copy, Check } from "lucide-react";
import { useSelector } from "react-redux";
import CustomButton from "../../../components/common/CustomButton/CustomButton";
import CustomModalDialog from "../../../components/common/CustomModalDialog/CustomModalDialog";
import QrGenerator from "./inviteScanner";
import CopyToClipboard from "react-copy-to-clipboard";
import toast from "react-hot-toast";
const { VITE_APP_FRNTEND_URL } = import.meta.env;

export default function InviteFriendsModal() {
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const { siteDetails } = useSelector((state) => state.general);
  const { userData } = useSelector((state) => state.auth);
  const { referCode } = useSelector((state) => state.auth);
  const referralLink = `${VITE_APP_FRNTEND_URL}?type=signup&referralCode=${referCode || ""
    }`;


  const { referralAmount } = useMemo(() => {
    const referralRaw = siteDetails?.referral;
    let referral = {};

    if (typeof referralRaw === "string") {
      try {
        referral = JSON.parse(referralRaw);
      } catch {
        referral = {};
      }
    } else if (typeof referralRaw === "object") {
      referral = referralRaw;
    }

    return { referralAmount: referral?.amount || 0 };
  }, [siteDetails?.referral]);

  return (
    <div className="min-h-full  flex justify-center p-4">
      <div className=" max-w-md w-full p-3">
        {/* Header */}
        <div className="text-center bg-grey  rounded-xl shadow-md mb-2">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="text-6xl">💰</div>
              <div className="absolute -top-2 -right-2 text-4xl">✨</div>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            <span className="text-green-500">${referralAmount}</span>
          </h1>
          <h2 className="text-3xl font-bold text-gray-to-white-900">ON US</h2>
        </div>
        <p className="text-center text-gray-to-white-600 text-sm py-4">
          Refer a Friend and Receive Promo!
        </p>
        {/* Description */}
        <p className="text-center text-gray-to-white-600 text-sm mb-8">
          For every friend that signs up and deposits, we'll give you{" "}
          <span className="font-semibold text-gray-to-white-900">
            ${referralAmount} in bonus funds instantly!
          </span>{" "}
          Use the code below to send to others.
        </p>

        {/* Referral Code Section */}
        <div className="bg-muted rounded-2xl p-6 mb-6">
          <p className="text-gray-to-white-600 text-sm font-medium mb-3">Use code</p>
          <div className="flex items-center justify-between gap-3">
            <code className="text-xl font-bold text-gray-to-white-900">{referCode}</code>
            <CopyToClipboard
              text={referralLink}
              onCopy={() => {
                setCopied(true);
                toast.success('Code copied!')
              }}
            >
              <CustomButton
                // onClick={handleCopyCode}
                className="bg-gradient-to-r !flex from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium text-sm"
                classChildren="flex flex-row items-center gap-2"
              >
                {copied ? (
                  <>
                    <Check size={16} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    Copy
                  </>
                )}
              </CustomButton>
            </CopyToClipboard>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <CustomButton
            onClick={() => {
              const name = userData?.firstName || "";
              const subject = encodeURIComponent("Your friend invited you!");

              const signupLink = referralLink;
              const emailBody = `
Hi there!

Your friend ${name} has invited you to join our platform.
Click the link below to sign up:
${signupLink}

Thanks!
`;

              const body = encodeURIComponent(emailBody.trim());

              window.open(`mailto:?subject=${subject}&body=${body}`, "_blank");
            }}
            classChildren="flex flex-row items-center gap-2"
            className="w-full cursor-pointer bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
          >
            <Mail size={20} />
            Email a friend
          </CustomButton>
        </div>

        <div
          onClick={() => setShowQR(true)}
          className="bg-gray-100 rounded-2xl p-4 mb-6 cursor-pointer hover:bg-gray-200 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gray-300 p-2 rounded-lg">
                <QrCode size={24} className="text-gray-700" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">
                  Show QR code
                </p>
                <p className="text-xs text-gray-500">
                  Quickly invite your friends
                </p>
              </div>
            </div>
            <div className="text-gray-400">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-xs text-gray-500">
          Limit 10 referral bonuses in 30 days.
        </p>
      </div>
      {showQR && (
        <CustomModalDialog
          hideCloseButton={false}
          isOpen={showQR}
          onOpenChange={() => setShowQR(false)}
          classModalBase="!max-w-[500px] !rounded-2xl !border-none !bg-background !px-6 !py-6"
          classModalBackdrop="bg-black/60"
          classCloseIcon=""
          modalBodyContent={<QrGenerator referralLink={referralLink} />}
        />
      )}
    </div>
  );
}
