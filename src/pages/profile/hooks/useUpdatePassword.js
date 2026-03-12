import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { updatePassword } from "../../../redux/thunk/auth.thunk";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

const useUpdatePassword = () => {
  const dispatch = useDispatch();
  const { updatePasswordLoading } = useSelector((state) => state.auth);
  const { t } = useTranslation();
  const updatePasswordInitialValues = {
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  };

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/;

  const updatePasswordSchema = Yup.object().shape({
    oldPassword: Yup.string()
      .trim()
      .required(t("validation.password.requiredOld"))
      .min(8, t("validation.password.min"))
      .max(20, t("validation.password.max"))
      .matches(passwordRegex, t("validation.password.pattern")),

    newPassword: Yup.string()
      .trim()
      .required(t("validation.password.requiredNew"))
      .min(8, t("validation.password.min"))
      .max(20, t("validation.password.max"))
      .matches(passwordRegex, t("validation.password.pattern")),

    confirmPassword: Yup.string()
      .required(t("validation.password.requiredConfirm"))
      .oneOf([Yup.ref("newPassword"), null], t("validation.password.match")),
  });


  const handleUpdatePasswordSubmit = (values, actions) => {
    const { oldPassword, newPassword } = values;
    if(oldPassword === newPassword){
      return toast.error(t("validation.password.sameError"));
    }
    const payLoad = {
      oldPassword: oldPassword,
      newPassword:newPassword,
    };
    dispatch(updatePassword(payLoad));
    actions.resetForm();
  };

  return {
    updatePasswordInitialValues,
    updatePasswordSchema,
    updatePasswordLoading,
    handleUpdatePasswordSubmit,
  };
};

export default useUpdatePassword;
