import React, { useState } from "react";
import { AlertCircle, ChevronRight } from "lucide-react";
import { CustomProfilePage } from "../../../components/common/CustomProfilePage/CustomProfilePage";
import CustomButton from "../../../components/common/CustomButton/CustomButton";
import { useSelector } from "react-redux";

export default function WithdrawalModal() {
  const [activeTab, setActiveTab] = useState("funds");
  const {  userData } = useSelector((state) => state.auth);
  const WalletAmount =
    Array.isArray(userData?.wallets) && userData.wallets.length > 0
      ? userData.wallets[0].amount
      : 0;
  return (
    <div className="p-4">
      <CustomProfilePage title="Withdrawal" isShowTabs={false}>
        <div className="flex justify-center max-h-full items-center">
          <div className="w-full max-w-lg">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 ">
              Withdrawals
            </h3>

            <div className=" mb-6 border border-[#35C5CD] p-1 rounded-lg ">
              <p className="text-sm text-gray-to-white-700">
                PayPal is experiencing a delay in processing. Please use 
              </p>
              <p className="text-sm text-gray-to-white-700"> another withdrawal method.</p>
            </div>

            <div className="flex gap-2 mb-6 ">
              <CustomButton
                onClick={() => setActiveTab("funds")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === "funds"
                    ? "bg-secondary !text-black"
                    : "border border-secondary text-gray-to-white-600"
                }`}
              >
                Funds
              </CustomButton>
              <CustomButton
                onClick={() => setActiveTab("history")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === "history"
                    ? "bg-secondary !text-black"
                    : "border border-secondary text-gray-to-white-600"
                }`}
              >
                History
              </CustomButton>
            </div>

            <div className="mb-6 flex gap-2 text-center">
              <p className="text-md text-gray-400 font-bold ">Balance </p>
              <p className="text-md text-gray-to-white-700">
                $
                {WalletAmount}
              </p>
            </div>

            <div className="mb-4">
              <h4 className="text-base  text-gray-to-white-600 mb-3">
                Add Methods
              </h4>

              <div className="border border-gray-200 rounded-4xl p-4 hover:bg-state-hover transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-[8em]">
                    <span className="text-sm font-medium text-gray-to-white-700">
                      Online Banking
                    </span>

                    <div className="flex items-center gap-4">
                    <img src="/assets/images/png/c.png" />
                    <img src="/assets/images/png/n.png" />
                    <img src="/assets/images/png/payImg.png" />
                    </div>
                  </div>

                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </CustomProfilePage>
    </div>
  );
}
