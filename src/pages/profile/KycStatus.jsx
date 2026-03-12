import { memo } from "react";
import { KYC_STATUS } from "../../constants";
import KycApprovedIcon from "../../../public/assets/images/webp/KycApproved.webp";
import KycPendingIcon from "../../../public/assets/images/webp/KycPending.webp";

const statusMap = {
  [KYC_STATUS.PENDING]: {
    image: KycPendingIcon,
    title: "KYC Verification Pending",
    description:
      "We wanted to let you know that your KYC verification is currently pending. You will be notified via email once your KYC is approved.",
  },
  [KYC_STATUS.APPROVED]: {
    image: KycApprovedIcon,
    title: "KYC verification has been successfully completed!",
    description:
      "Thank you for your cooperation in providing the required documents. Your account is now fully verified.",
  },
};

const KycStatus = ({ status }) => {
  const statusContent = statusMap[status];
  if (!statusContent) return null; 
  const { image, title, description } = statusContent;

  return (
    <div className="bg-muted my-3.5 px-4 rounded-lg min-h-[18.75rem]  flex flex-col items-center justify-center" >
      {image && <img src={image} alt="status_image" />}
      <h2 className="text-lg font-bold text-center text-whiteOffset-3000 mt-4">{title}</h2>
      <p className="text-sm font-normal text-whiteOffset-3000 text-center mt-2">{description}</p>
    </div>
  );
};

export default memo(KycStatus);
