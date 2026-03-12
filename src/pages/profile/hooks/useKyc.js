import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getDocumentLabels,
  getUserDocuments,
  uploadKycDocument,
} from "../../../redux/thunk/auth.thunk";
import { KYC_STATUS } from "../../../constants";
import { objectToFormData } from "../../../constants/utility";

const MAX_IMAGE_SIZE_MB = 1;
const MAX_PDF_SIZE_MB = 2;

const useKyc = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const {
    documentLablesData,
    userDocumentsData,
    uploadDocumentLoading,
    userData,
    userDocumentsLoading,
    documentLablesLoading,
  } = useSelector((state) => state.auth);

  const documentLabelsCount = useMemo(
    () => documentLablesData.filter((doc) => doc.required).length,
    [documentLablesData]
  );

  const userDocumentLabelsLength = useMemo(
    () =>
      userDocumentsData.filter(
        (doc) =>
          (doc?.status === KYC_STATUS.PENDING ||
            doc?.status === KYC_STATUS.APPROVED) &&
          doc?.documentLabel?.required
      ).length,
    [userDocumentsData]
  );

  const isAllDocumentsPending = useMemo(() => {
    const requiredDocuments = userDocumentsData.filter(
      (item) => item.documentLabel?.required
    );
    return (
      userDocumentLabelsLength >= documentLabelsCount &&
      requiredDocuments.every((item) => {
        return (
          item.status !== KYC_STATUS.REJECTED &&
          item.status !== KYC_STATUS.REQUESTED
        );
      })
    );
  }, [userDocumentsData, documentLabelsCount, userDocumentLabelsLength]);

  const isAllDocumentsApproved = useMemo(() => {
    const requiredDocuments = userDocumentsData.filter(
      (item) => item.documentLabel?.required
    );

    return (
      requiredDocuments.length > 0 &&
      requiredDocuments.every((item) => item.status === KYC_STATUS.APPROVED)
    );
  }, [userDocumentsData]);
  const checkForRejectionLabels = useMemo(() => {
    const rejectedDocuments = userDocumentsData
      .filter(({ status }) => status === KYC_STATUS.REJECTED)
      .map(
        ({
          documentLabelId: id,
          documentLabel: { name, required } = {},
          comment,
        }) => ({
          id,
          name,
          required,
          kycRejectDescription: comment ?? `${KYC_STATUS.REJECTED} ${name}`,
        })
      );
    const requetedDocuments = userDocumentsData
      .filter(
        ({ status, documentLabel: { required } }) =>
          status === KYC_STATUS.REQUESTED && required
      )
      .map(
        ({ documentLabelId: id, documentLabel: { name, required } = {} }) => ({
          id,
          name,
          required,
        })
      );

    const newRequiredDocuments =
      userDocumentsData?.length > 0
        ? documentLablesData
            .filter(
              (label) =>
                !userDocumentsData.some(
                  (userLabel) =>
                    Number(userLabel.documentLabelId) === Number(label.id)
                ) && label.required
            )
            .map(({ id, name, required }) => ({ id, name, required }))
        : [];

    const allDocumnets = [
      ...rejectedDocuments,
      ...requetedDocuments,
      ...newRequiredDocuments,
    ];
    const requiredDocumentLablesData=documentLablesData.filter(c=>c.required)
    return allDocumnets?.length > 0 ? allDocumnets : requiredDocumentLablesData;
  }, [userDocumentsData, documentLablesData]);

  const isLastTab =
    activeTab ===
    (checkForRejectionLabels ? checkForRejectionLabels.length - 1 : 0);

  const toggleTab = (tab) => {
    const targetFile = uploadedFiles[tab - 1];
    const isRequired = checkForRejectionLabels[tab - 1]?.required;
    if (isRequired && !targetFile?.file) {
      setErrorMessage("Please upload document before proceeding.");
    } else {
      setActiveTab(tab);
      setErrorMessage("");
    }
  };

  const previousToggleTab = () => {
    setActiveTab(activeTab - 1);
    setErrorMessage("");
    // const targetFile = uploadedFiles[tab + 1];
    // const isRequired = checkForRejectionLabels[tab + 1]?.required;

    // if (targetFile?.file) {
    //   setActiveTab(tab);
    //   setErrorMessage("");
    // } else if (!isRequired) {
    //   setActiveTab(tab);
    //   setErrorMessage("");
    // } else {
    //   setErrorMessage("Please upload document before proceeding.");
    // }
  };

  const handleAllFileUpload = (event, index) => {
    const file = event.currentTarget?.files[0];
    const isRequired = checkForRejectionLabels[index]?.required;
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/jpg",
      "application/pdf",
    ];
    
    if (file) {
      const isDuplicate = uploadedFiles.some(
        (uploadedFile) =>
          uploadedFile?.file?.name === file.name &&
          uploadedFile?.file?.size === file.size
      );
      if (isDuplicate) {
        setErrorMessage(`The file ${file.name} has already been uploaded.`);
        event.target.value = "";
        return;
      }

      if (!allowedTypes.includes(file.type)) {
        let errorMessages = "";
        if (file.type.startsWith("image/")) {
          errorMessages =
            "Unsupported image type. Only JPEG and PNG formats are allowed.";
        } else {
          errorMessages = "Only image and PDF files are allowed.";
        }
        setErrorMessage(errorMessages);
        event.target.value = "";
        return;
      }

      const fileSizeMB = file.size / (1024 * 1024);
      if (
        (file.type.startsWith("image/") && fileSizeMB > MAX_IMAGE_SIZE_MB) ||
        (file.type === "application/pdf" && fileSizeMB > MAX_PDF_SIZE_MB)
      ) {
        const errorMessages = file.type.startsWith("image/")
          ? "Image size is exceeded from 1 MB"
          : "Pdf size is exceeded from 1 MB";
        setErrorMessage(errorMessages);
        event.target.value = "";
        return;
      }
      setUploadedFiles((prev) => {
        const updatedFiles = [...prev];
        updatedFiles[index] = {
          id: checkForRejectionLabels[index]?.id,
          file,
        };
        return updatedFiles;
      });
      setErrorMessage("");
      event.target.value = "";
    } else if (!isRequired) {
      setUploadedFiles((prev) => {
        const updatedFiles = [...prev];
        updatedFiles[index] = {
          id: checkForRejectionLabels[index]?.id,
          file: null,
        };
        return updatedFiles;
      });
      setErrorMessage("");
      event.target.value = "";
    }
  };

  const shiftTab = () => {
    if (isLastTab) {
      dispatch(getUserDocuments());
    }
    toggleTab(activeTab + 1);
  };

  const handleSubmit = () => {
    const { id, file } = uploadedFiles[activeTab] || {};
    const formData = objectToFormData({
      userId: userData?.id,
      labelId: id,
      file,
    });
    dispatch(uploadKycDocument({ formData, shiftTab }));
  };

  const handleNextClick = () => {
    if (
      !uploadedFiles[activeTab] &&
      !checkForRejectionLabels[activeTab]?.required
    ) {
      toggleTab(activeTab + 1);
      return;
    }
    handleSubmit();
  };

  useEffect(() => {
    dispatch(getDocumentLabels());
    dispatch(getUserDocuments());
  }, []);

  return {
    isLastTab,
    activeTab,
    errorMessage,
    isAllDocumentsPending,
    isAllDocumentsApproved,
    uploadDocumentLoading,
    checkForRejectionLabels,
    documentLablesLoading,
    userDocumentsLoading,
    uploadedFiles,
    userKycStatus: userData?.kycStatus,
    handleNextClick,
    previousToggleTab,
    handleAllFileUpload,
  };
};

export default useKyc;
