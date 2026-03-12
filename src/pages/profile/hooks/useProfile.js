import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  cleanedPhoneCode,
  formatDateToISO,
  removeDialCodeFromNumber,
} from "../../../constants/utility";
import { updateProfile } from "../../../redux/thunk/auth.thunk";
import { useTranslation } from "react-i18next";

const useProfile = () => {
  const dispatch = useDispatch();
  const { userData, updatePrfileLoading } = useSelector((state) => state.auth);
  const { t } = useTranslation();

  const generalSettingsInitialValues = {
    firstName: userData?.firstName || "",
    lastName: userData?.lastName || "",
    username: userData?.username || '',
    email: userData?.email || "",
    phone:  userData?.phone ? `${cleanedPhoneCode(userData?.phoneCode)}${userData?.phone}` : "",
    phoneCode: userData?.phoneCode || "",
    dateOfBirth: userData?.dateOfBirth || "",
    countryId: userData?.countryId ?? null,
    stateId: userData?.stateId ?? null,
    // userId:Number(userData?.id)
  };

  const updateProfileSchema = Yup.object().shape({
    firstName: Yup.string()
      .trim()
      .required(t("validation.firstName.required"))
      .min(2, t("validation.firstName.min"))
      .max(50, t("validation.firstName.max"))
      .matches(/^[A-Za-z]{2,50}$/, t("validation.firstName.pattern")),

    lastName: Yup.string()
      .trim()
      .required(t("validation.lastName.required"))
      .min(2, t("validation.lastName.min"))
      .max(50, t("validation.lastName.max"))
      .matches(/^[A-Za-z]{2,50}$/, t("validation.lastName.pattern")),

    username: Yup.string()
      .trim()
      .required(t("validation.username.required"))
      .matches(/^[a-zA-Z0-9_]+$/, t("validation.username.pattern")),

    email: Yup.string()
      .trim()
      .required(t("validation.email.required"))
      .email(t("validation.email.invalid")),

    dateOfBirth: Yup.date()
      .required(t("validation.dateOfBirth.required"))
      .max(new Date(), t("validation.dateOfBirth.future"))
      .test('age-validation', t("validation.dateOfBirth.age"), function (value) {
        if (!value) return false;
        const today = new Date();
        const birthDate = new Date(value);
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          return age - 1 >= 13;
        }
        return age >= 13;
      }),

    phone: Yup.string()
      .trim()
      .required(t("validation.phone.required"))
      .matches(/^\+?\d{7,15}$/, t("validation.phone.invalid"))
      .min(7, t("validation.phone.min"))
      .max(15, t("validation.phone.max")),
  });



  const handleProfileSubmit = (values) => {
    const { dateOfBirth, phone, phoneCode, ...rest } = values;
    const formattedDate = formatDateToISO(dateOfBirth)
    const payload = {
      dateOfBirth: formattedDate,
      phone: removeDialCodeFromNumber(phoneCode, phone),
      phoneCode,
      ...rest,
    };
    dispatch(updateProfile(payload));
  };



  return {
    generalSettingsInitialValues,
    updatePrfileLoading,
    updateProfileSchema,
    handleProfileSubmit,
  };
};

export default useProfile;
