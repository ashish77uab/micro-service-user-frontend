import React from "react";
import { CustomProfilePage } from "../../../components/common/CustomProfilePage/CustomProfilePage";

export default function NoTaxList() {
  return (
    <div className="min-h-[60vh] bg-gray-100 p-4">
      <CustomProfilePage isShowTabs={false} title={"Tax Information"}>
        <div className="flex justify-center items-center flex-col">
          <img src="/assets/images/png/NoTaximg.png" alt="noTax" />
          <h2 className="text-black font-bold text-lg py-2">You Have 0 Statements</h2>
          <div className="text-gray-900 py-1 text-center">
          <p >
            Please consult your tax advisor if you have any questions about how
            this information may
          </p>
          <p>
            {" "}
            impact your personal tax situation. Nothing herein is or should be
            construed as tax advice
          </p>
          <p className="py-4">
            If you think you should have received a form please contact customer
            support.
          </p>
          </div>
        
         <div className="flex py-4 gap-6">
         <div className="flex justify-center items-center gap-2">
            <img src="/assets/images/png/questionImg.png" />
            <span>Help Center </span>
          </div>
          <div className="flex justify-center items-center gap-2">
            <img src="/assets/images/png/questionImg.png" />
            <span>Live Support </span>
          </div>
         </div>
        </div>
      </CustomProfilePage>
    </div>
  );
}
