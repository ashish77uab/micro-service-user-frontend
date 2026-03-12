import React from "react";
import CustomButton from "../../common/CustomButton/CustomButton";
import { useTranslation } from "react-i18next";

const ChatSettingsList = [
  {
    title: "chatRules",
    rules: [
      "ruleOne",
      "ruleTwo",
      "ruleThree",
      "ruleFour",
      "ruleFive",
      "ruleSix"
     ],
    btnText: "gotIt",
  },
];

export default function ChatSettings({ handleChatSetting }) {
  const { t } = useTranslation();

  return (
    <div className="bg-modal-background rounded-2xl z-[999999] shadow-2xl max-w-2xl w-full mx-4 pt-4 px-3 md:px-6 max-h-[50vh] overflow-hidden flex flex-col">
      {ChatSettingsList.map((setting, index) => (
        <div key={index} className="flex flex-col h-full">
          {/* Header */}
          <div className=" rounded-t-2xl min-h-9 w-full p-2  md:px-6 md:py-4 flex items-center justify-center ">
            <h2 className="font-semibold text-2xl text-gray-to-white-700">
              {t(`chatSection.${setting.title}`)}
            </h2>
          </div>

          {/* Content */}
          <div className="flex-1 bg-[#D2D2D2] rounded-2xl overflow-y-auto p-6">
            <div className="space-y-4">
              {setting.rules.map((rule, ruleIndex) => (
                <div key={ruleIndex} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-1 h-1 bg-[#262626] rounded-full mt-2"></div>
                  <p className="text-[#262626] text-lg leading-relaxed flex-1">
                    {t(`chatSection.${rule}`)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-100  rounded-b-2xl">
            <CustomButton 
              onClick={handleChatSetting}
              className="w-full text-[#262626] text-lg bg-primary cursor-pointer hover:bg-primary/80 font-medium py-3 px-6 rounded-4xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              {t(`buttonText.${setting.btnText}`)}
            </CustomButton>
          </div>
        </div>
      ))}
    </div>
  );
}