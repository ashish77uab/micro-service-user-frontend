import React from 'react';
import {  Shield } from 'lucide-react';
import PhoneImg from'../../../assets/images/mobile.png'
import DeskTopImg from'../../../assets/images/desktop.png'
import CustomButton from '../../../components/common/CustomButton/CustomButton';

export default function WithdrawPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-full bg-gray-50 px-4 py-12">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-sm p-8">
        {/* Main Heading */}
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
          Let's get you verified
        </h1>
        
        {/* Subheading */}
        <p className="text-gray-600 text-base mb-10 text-center">
          It will only take <span className="text-indigo-600 font-medium">1 minute</span>
        </p>

        {/* What You Will Need Section */}
        <div className="mb-10">
          <p className="text-center text-base text-gray-900 mb-8 font-semibold">
            What you will need:
          </p>
          
          <div className="flex items-start justify-center gap-16 mb-8">
            {/* Government ID */}
            <div className="flex flex-col items-center max-w-[140px]">
              <div className="w-16 h-16 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center mb-3">
                <img src={DeskTopImg} alt='Smartphone' className="w-8 h-8 object-contain" />
              </div>
              <p className="text-sm text-gray-700 text-center font-medium leading-snug">
                Your Government
                <br />
                Issued ID
              </p>
            </div>

            {/* Smartphone */}
            <div className="flex flex-col items-center max-w-[140px]">
              <div className="w-16 h-16 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center mb-3">
               <img src={PhoneImg} alt='Smartphone' className="w-8 h-8 object-contain" />
              </div>
              <p className="text-sm text-gray-700 text-center font-medium leading-snug">
                Your smartphone
              </p>
            </div>
          </div>
        </div>

        {/* Get Started Button */}
        <div className="flex justify-center mb-8">
          <CustomButton
            className="bg-[#35C5CD] text-white font-semibold py-3.5 px-20 rounded-lg transition-all duration-200 text-base shadow-sm hover:shadow-md"
          >
            Get started
          </CustomButton>
        </div>

        {/* Powered by Badge */}
        <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
          <span>powered by</span>
          <div className="flex items-center gap-1">
            <Shield className="w-4 h-4 text-orange-500" fill="currentColor" />
            <span className="font-semibold text-gray-900">Socure</span>
          </div>
        </div>
      </div>
    </div>
  );
}