
import React from 'react'
import CustomModalDialog from '../../../components/common/CustomModalDialog/CustomModalDialog'
import CustomButton from '../../../components/common/CustomButton/CustomButton'
import PhoneImg from'../../../assets/images/mobile.png'
import DeskTopImg from'../../../assets/images/desktop.png'

export default function GetStartedPopup({isModalOpen, setIsModalOpen}) {
  
  const modalBodyContent = (
    <div className="flex flex-col items-center justify-center py-2">
      <p className="text-gray-500 text-sm mb-6 text-center">
        It will only take 1 minute
      </p>

      <div className="mb-6 w-full">
        <p className="text-center text-sm text-gray-700 mb-6 font-medium">
          What You Will need:
        </p>
        <div className="flex items-center justify-center gap-16 max-md:gap-12">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
              <img src={DeskTopImg} alt='Government ID' className="w-8 h-8 object-contain" />
            </div>
            <p className="text-xs text-gray-700 text-center font-medium leading-tight">
              Your Government
            </p>
            <p className="text-xs text-gray-700 text-center font-medium leading-tight">
              Issued Id
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
              <img src={PhoneImg} alt='Smartphone' className="w-8 h-8 object-contain" />
            </div>
            <p className="text-xs text-gray-700 text-center font-medium leading-tight">
              Your Smartphone
            </p>
          </div>
        </div>
      </div>

      <CustomButton
        onClick={() => setIsModalOpen(false)}
        className="w-full bg-[#35C5CD] hover:bg-[#2eb4bc] text-gray-900 font-semibold py-3.5 px-8 rounded-full transition-colors duration-200 text-base"
      >
        Get Started
      </CustomButton>
    </div>
  );

  return (
    <CustomModalDialog 
      isOpen={isModalOpen} 
      onOpenChange={setIsModalOpen}
      modalHeaderTitle="Let's Get You verified"
      modalBodyContent={modalBodyContent}
      hideCloseButton={false}
      classModalBase="!max-w-md !rounded-xl border border-none !bg-white"
      classModalBackdrop="!bg-black/50"
      classModalHeader="!mb-4"
      classModalHeaderTitle="!text-gray-900 !text-3xl max-md:!text-2xl !font-bold"
      classModalBody="!overflow-visible"
      classModalBodyWrapper="!overflow-visible"
      classCloseBtn="!text-gray-900 hover:!text-gray-700"
      classCloseIcon="!text-gray-900"
      preventCloseOnOutsideClick={false}
      placement="center"
    />
  )
}