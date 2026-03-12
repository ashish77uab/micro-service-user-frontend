import React, { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomModalDialog from '../../components/common/CustomModalDialog/CustomModalDialog';
import useModalVisibility, {
  VALID_MODAL_TYPES,
} from '../../hooks/useModalVisibility';
import Loading from '../../components/common/Loading';
import { useSelector } from 'react-redux';
import AuthWrapper from '../../components/Auth/AuthWrapper';

const Login = lazy(() => import('../../components/Auth/Login'));
const Register = lazy(() => import('../../components/Auth/Register'));
const ForgotPassword = lazy(() => import('../../components/Auth/ForgotPassword'));
const EmailVerification = lazy(() => import('../../components/Auth/EmailVerification'));
const ResetPassword = lazy(() => import('../../components/Auth/ResetPassword'));

const MODAL_COMPONENTS = {
  login: (
    <Suspense fallback={<Loading />}>
      <AuthWrapper><Login /></AuthWrapper>
    </Suspense>
  ),
  signup: (
    <Suspense fallback={<Loading />}>
      <AuthWrapper><Register /></AuthWrapper>
    </Suspense>
  ),
  'forgot-password': (
    <Suspense fallback={<Loading />}>
      <ForgotPassword />
    </Suspense>
  ),
  'reset-password': (
    <Suspense fallback={<Loading />}>
      <ResetPassword />
    </Suspense>
  ),
  'email-verified': (
    <Suspense fallback={<Loading />}>
      <EmailVerification />
    </Suspense>
  ),
};

const AuthModals = ({ type }) => {
  const navigate = useNavigate();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { showModal, handleModalVisibility } = useModalVisibility(type);
  const modalContent = MODAL_COMPONENTS[type];

  const modalStyles = {
    signup: 'top-[calc(var(--headerHeight)_+_1.25rem)] sm:!max-w-[1000px] !w-full md:!h-[80vh] h-[95vh] w-full !border-0 !px-4 max-md:!px-4 !py-0 max-md:!py-4 !mx-0 !my-12 max-sm:!bg-transparent max-sm:!backdrop-blur-none max-sm:!bg-none',
    login: 'sm:!max-w-[1000px] !w-full sm:!w-full !max-h-[72%] md:!h-[700px] !border-0 !px-4 max-md:!px-0 !py-0 max-md:!py-0 !mx-0 !my-12 max-sm:!bg-red  ',
     'forgot-password': 'sm:!max-w-[1000px] !w-[90%] sm:!w-full !h-[44%] sm:!h-[700px] !border-0 !px-4 max-md:!px-0 !py-0 max-md:!py-0 !mx-0 !my-12 max-sm:!bg-transparent max-sm:!backdrop-blur-none max-sm:!bg-none', // Same as login
     'reset-password': 'sm:!max-w-[1000px] !w-[90%] sm:!w-full !h-[44%] sm:!h-[700px] !border-0 !px-4 max-md:!px-0 !py-0 max-md:!py-0 !mx-0 !my-12 max-sm:!bg-transparent max-sm:!backdrop-blur-none max-sm:!bg-none', // Same as login,
     'email-verified': 'sm:!max-w-[600px] !w-[50%] sm:!w-full !h-[44%] sm:!h-[700px] !border-0 !px-4 max-md:!px-0  rounded-lg !py-0 max-md:!py-0 !mx-0 !my-12 max-sm:!bg-transparent max-sm:!backdrop-blur-none max-sm:!bg-none',
    };

  if (!modalContent || !VALID_MODAL_TYPES.includes(type) || isLoggedIn) {
    navigate('/');
  }

  return (
    <CustomModalDialog
      isOpen={showModal?.[type]}
      onOpenChange={() => handleModalVisibility(type)}
      hideCloseButton={false}
      preventCloseOnOutsideClick={true}
      classModalBackdrop={`auth-pages-back !z-[700]`}
      classModalWrapper={`!z-[976] !items-center max-md:!justify-center`}
      classCloseBtn='top-2 right-5.5'
      classModalBase={`
      bg-no-repeat bg-cover max-md:!bg-transparent bg-linear-none ${modalStyles[type]} `}
      // classModalBase=''
      classCloseIcon='!text-foreground !z-[999]'
      modalBodyContent={MODAL_COMPONENTS[type]}
      classModalContentWrapper="
      h-auto
      md:!h-full
    "
    classModalBodyWrapper="
    h-auto
    md:!h-full
    max-md:overflow-y-auto
  "
    />
  );
};

export default AuthModals;
