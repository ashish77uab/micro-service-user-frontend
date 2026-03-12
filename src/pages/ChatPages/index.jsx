import React from 'react';
// import { useNavigate } from 'react-router-dom';
import CustomModalDialog from '../../components/common/CustomModalDialog/CustomModalDialog';
import useModalVisibility from '../../hooks/useModalVisibility';
// import { useSelector } from 'react-redux';
import ChatSection from '../../components/Auth/Chat/ChatSection';


const ChatModals = ({ type }) => {
//   const navigate = useNavigate();
//   const { isLoggedIn } = useSelector((state) => state.auth);
  const { showModal, handleModalVisibility } = useModalVisibility(type);
//   const modalContent = MODAL_COMPONENTS[type];
  

//   if ( !VALID_MODAL_TYPES.includes(type) || isLoggedIn) {
//     navigate('/');
//   }



  return (
    <CustomModalDialog
      isOpen={showModal?.[type]}
      onOpenChange={() => handleModalVisibility(type)}
      hideCloseButton={false}
      classModalBackdrop={` !z-[700]`}
      classModalWrapper={`!z-[976] !items-center max-md:!justify-center`}
      classCloseBtn='top-2 right-5.5'
      classModalBase={`
      bg-no-repeat bg-cover max-md:!bg-transparent bg-linear-none h-[700px]`}
      // classModalBase=''
      classCloseIcon='!text-black !top-2 !z-[999]'
      modalBodyContent={<ChatSection/>}
      classModalContentWrapper='!h-full'
      classModalBodyWrapper='!h-full'
    />
  );
};

export default ChatModals;
