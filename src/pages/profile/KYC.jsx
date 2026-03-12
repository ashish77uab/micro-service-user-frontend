import React, { memo } from "react";
import FileUpload from "./FileUpload";
import useKyc from "./hooks/useKyc";
import Loading from "../../components/common/Loading";
import KycStatus from "./KycStatus";
import { KYC_STATUS } from "../../constants";
import { useTranslation } from "react-i18next";

const KYC = () => {
  const {
    isLastTab,
    activeTab,
    errorMessage,
    userKycStatus,
    uploadedFiles,
    isAllDocumentsPending,
    uploadDocumentLoading,
    isAllDocumentsApproved,
    checkForRejectionLabels,
    documentLablesLoading,
    userDocumentsLoading,
    handleNextClick,
    previousToggleTab,
    handleAllFileUpload,
  } = useKyc();
  const { t } = useTranslation();

  if (documentLablesLoading || userDocumentsLoading) {
    return <Loading minHeight="100" />;
  }

  if (isAllDocumentsApproved || userKycStatus) {
    return <KycStatus status={KYC_STATUS.APPROVED} />;
  }

  if (!userKycStatus && isAllDocumentsPending) {
    return <KycStatus status={KYC_STATUS.PENDING} />;
  }

  return (
    <>
      <div className="max-w-7xl p-6">
        <h1 className="text-2xl font-semibold text-secondary mb-8">
          {" "}
          {t("profile.kycVerification")}
        </h1>

        <div className="relative mb-8">
          <div className="flex justify-between relative z-10">
            {checkForRejectionLabels?.map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${activeTab >= index ? "bg-[#35C5CD]" : "bg-gray-200"
                    }`}
                >
                  <svg
                    className={`w-6 h-6 ${activeTab >= index ? "text-white" : "text-gray-400"
                      }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <span className="text-md text-gray-to-white-600">{step.name}</span>
              </div>
            ))}
          </div>

          <div className="relative mt-4">
            <div className="w-full h-2 bg-accent rounded"></div>
            <div
              className="absolute top-0 left-0 h-2 bg-[#35C5CD] rounded transition-all duration-500"
              style={{
                width:
                  checkForRejectionLabels.length > 0
                    ? `${(uploadedFiles.filter((file) => file?.file).length /
                      checkForRejectionLabels.length) *
                    100
                    }%`
                    : "0%",
              }}
            />
          </div>
        </div>

        <div className="mb-6">
          <FileUpload
            key={activeTab}
            fileName={uploadedFiles[activeTab]?.file?.name}
            fileChangeHandler={(e) => handleAllFileUpload(e, activeTab)}
          />
        </div>

        {checkForRejectionLabels[activeTab]?.kycRejectDescription && (
          <div className="mb-4 p-4 bg-muted border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">
              <strong>{t("Rejection Reason")}: </strong>
              <div>
                {checkForRejectionLabels[activeTab]?.kycRejectDescription}
              </div>
            </p>
          </div>
        )}

        {errorMessage && (
          <div className="mb-4 p-4 bg-muted border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{errorMessage}</p>
          </div>
        )}

        <div className="flex gap-4 ">
          <button
            onClick={previousToggleTab}
            disabled={uploadDocumentLoading || activeTab <= 0}
            className={`px-8 py-3 rounded-full text-base font-medium transition-all duration-200 ${activeTab > 0
                ? "bg-[#35C5CD] text-white hover:bg-[#2eb8c0] shadow-sm"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
          >
            {t("buttonText.previous")}
          </button>

          <button
            onClick={handleNextClick}
            disabled={
              (!uploadedFiles[activeTab]?.file &&
                checkForRejectionLabels[activeTab]?.required) ||
              uploadDocumentLoading
            }
            className={`px-8 py-3 rounded-full text-base font-medium transition-all duration-200 border-2 ${(uploadedFiles[activeTab]?.file ||
                !checkForRejectionLabels[activeTab]?.required) &&
                !uploadDocumentLoading
                ? "border-[#35C5CD] text-[#35C5CD] hover:bg-[#35C5CD] hover:text-white"
                : "border-gray-300 text-gray-400 cursor-not-allowed"
              }`}
          >
            {uploadDocumentLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                {t("buttonText.loading")}
              </div>
            ) : isLastTab ? (
              t("buttonText.submit")
            ) : (
              t("buttonText.next")
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default memo(KYC);
