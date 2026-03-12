import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const VALID_MODAL_TYPES = ['login', 'signup', 'forgot-password', 'reset-password', 'email-verified', 'resend-email','chat'];

const useModalVisibility = (modalType) => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState({});

  useEffect(() => {
    if (VALID_MODAL_TYPES.includes(modalType)) {
      setShowModal({ [modalType]: true });
    } else {
      setShowModal({});
    }
  }, [modalType]);

  const handleModalVisibility = (typeToClose) => {
    setShowModal({ [typeToClose]: false });
    navigate('/');
  };

  return {
    showModal,
    handleModalVisibility,
  };
};

export default useModalVisibility;
