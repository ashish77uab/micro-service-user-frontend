import { memo } from "react";
import CustomButton from "../../components/common/CustomButton/CustomButton";
import CustomInputField from "../../components/common/CustomInputField/CustomInputField";
import { Formik, Form } from "formik";
import useUpdatePassword from "./hooks/useUpdatePassword";
import { useTranslation } from "react-i18next";

const UpdatePassword = () => {
   const { t } = useTranslation();
  const {
    updatePasswordInitialValues,
    updatePasswordSchema,
    updatePasswordLoading,
    handleUpdatePasswordSubmit,
  } = useUpdatePassword();

  return (
    <div className="w-full h-full">
      <h2 className="text-3xl max-md:text-lg mb-7.5 max-lg:mb-4 font-semibold text-primary">
        Update Password
      </h2>
      <Formik
        initialValues={updatePasswordInitialValues}
        validationSchema={updatePasswordSchema}
        enableReinitialize={true}
        onSubmit={handleUpdatePasswordSubmit}
      >
        {({ values, touched, errors, handleBlur, handleChange }) => (
          <Form className="w-full grid sm:grid-cols-2 2xl:grid-cols-3 gap-x-3 gap-y-2 max-sm:grid-cols-1">
            <CustomInputField
              inputType="passwordField"
              id="Current Password"
              name="oldPassword"
              label={t("formFields.currentPassword")}
              placeholder={t("placeholders.currentPassword")}
              classLabelTitle="!font-light"
              classInputField=" !text-sm !font-light"
              classErrorText="text-danger-1000 text-xs"
              value={values.oldPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              errorText={touched.oldPassword && errors.oldPassword}
            />

            <CustomInputField
              inputType="passwordField"
              id="New Password"
              name="newPassword"
              label={t("formFields.newPassword")}
              placeholder={t("placeholders.newPassword")}
              classLabelTitle="!font-light"
              classInputField=" !text-sm !font-light"
              classErrorText="text-danger-1000 text-xs"
              value={values.newPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              errorText={touched.newPassword && errors.newPassword}
            />

            <CustomInputField
              inputType="passwordField"
              id="Confirm password"
              name="confirmPassword"
              label={t("formFields.confirmpassword")}
              placeholder={t("placeholders.confirmpassword")}
              classLabelTitle="!font-light"
              classInputField=" !text-sm !font-light"
              classErrorText="text-danger-1000 text-xs"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              errorText={touched.confirmPassword && errors.confirmPassword}
            />

            <div className=" max-sm:col-span-1 sm:col-span-2 2xl:col-span-3 mt-2.5">
              <div className="flex items-center gap-4">
                <CustomButton
                  type="submit"
                  buttonType="primary"
                  commonClass="max-sm:!w-full !min-w-[7.063rem]"
                  classChildren="max-sm:!w-full"
                  isLoading={updatePasswordLoading}
                  disabled={updatePasswordLoading}
                >
                  {t("formFields.update")}
                </CustomButton>

                <CustomButton
                  type="button"
                  buttonType="primaryOutline"
                  commonClass="max-sm:!w-full !min-w-[7.063rem]"
                  classChildren="max-sm:!w-full"
                >
                   {t("formFields.cancel")}
                </CustomButton>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default memo(UpdatePassword);
