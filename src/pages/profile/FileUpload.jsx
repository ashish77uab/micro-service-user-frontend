import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import CloudIcon from "../../assets/icons/components/CloudIcon";
import CustomButton from "../../components/common/CustomButton/CustomButton";
import { useTranslation } from "react-i18next";

const FileUpload = ({ fileName, fileChangeHandler }) => {


  const [preview, setPreview] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setPreview(null);
      }
    }

    fileChangeHandler(event);
  };



  const { t } = useTranslation();
  const triggerFileUpload = (e) => {
    e.preventDefault();
    document.getElementById("UploadDoc")?.click();
  };

  return (
    <div className="w-full text-center">
      <label
        htmlFor="UploadDoc"
        className="cursor-pointer bg-muted text-center flex justify-center items-center flex-col border border-gray-500 border-dashed rounded-md overflow-hidden p-7 w-full"
      >
        <Motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        >
          <CloudIcon />
        </Motion.div>

        <p className="text-gray-to-white-600 text-sm font-normal my-3 leading-tight">
          {t("kyc.selectOrdrag")} <br /> {t("kyc.yourFileShere")}
        </p>

        <CustomButton
          buttonType="textBtn"
          className="!min-w-[6.375rem] !text-base  text-foreground !font-normal underline"
          classChildren="!text-base !font-normal"
          onClick={triggerFileUpload}
        >
          {t("buttonText.upload")}
        </CustomButton>

        <input
          type="file"
          className="hidden"
          id="UploadDoc"
          onChange={handleFileChange}
          accept="image/*,.pdf,.doc,.docx"
        />

        {fileName && (
          <div className="mt-5">
            <p className="text-gray-to-white-600 font-medium">{fileName}</p>
            {/* <p className="text-gray-400 text-sm">
              (No image preview available)
            </p> */}
          </div>
        )}

        {preview && (
          <div className="mt-5">
            <img
              src={preview}
              alt="Preview"
              className="max-h-48 mx-auto rounded border border-border"
            />
          </div>
        )}
      </label>
    </div>
  );
};

export default FileUpload;
