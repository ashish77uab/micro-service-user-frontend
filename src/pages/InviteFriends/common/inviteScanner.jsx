import React from 'react';
import { QRCodeCanvas } from "qrcode.react";

const QrGenerator = ({ referralLink }) => {
  return (
    <div className="flex flex-col items-center justify-center p-2 bg-background">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-to-white-900 mb-3">
          Scan QR Code
        </h2>
        <p className="text-sm text-gray-to-white-600 max-w-md mx-auto px-4">
          Have your friend scan your code below with their camera to invite them as a referral
        </p>
      </div>
      
      {/* QR Code Container */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100 mb-6">
        <QRCodeCanvas
          value={referralLink || ""}
          size={250}
          bgColor={"#ffffff"}
          fgColor={"#000000"}
          level={"H"}
          includeMargin={true}
        />
      </div>
      

      
      {/* Brand Name */}
      <div className="mt-4">
        <p className="text-4xl font-bold text-[#35C5CD] tracking-wide">
          Stream DFS
        </p>
      </div>
    </div>
  );
};

export default QrGenerator;