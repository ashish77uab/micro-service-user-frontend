import { memo } from "react";
import { Formik, Form } from "formik"; // ✅ Correct source
import CustomInputField from "../../components/common/CustomInputField/CustomInputField";
import CustomButton from "../../components/common/CustomButton/CustomButton";
import CustomDropdown from "../../components/common/CustomDropdown/CustomDropdown";
import useProfile from "./hooks/useProfile";
import CustomDatePicker from "../../components/common/CustomDatePicker/CustomDatePicker";
import { useTranslation } from "react-i18next";
import GeneralSettingsFields from "./GeneralSettingsFields";
// import { getLocalTimeZone, today } from "@internationalized/date";

const GeneralSettings = () => {
  const {
    generalSettingsInitialValues,
    updatePrfileLoading,
    updateProfileSchema,
    handleProfileSubmit,
  } = useProfile();
    const { t } = useTranslation();
  
  return (
    <div className="w-full">
      <h2 className="text-3xl max-md:text-lg mb-7.5 max-lg:mb-4 font-semibold text-primary">
       {t("profile.generalSettings")}
      </h2>

      <Formik
        initialValues={generalSettingsInitialValues}
        validationSchema={updateProfileSchema}
        enableReinitialize
        onSubmit={handleProfileSubmit}
      >
        {({
          values,
          touched,
          errors,
          handleBlur,
          handleChange,
          setFieldValue,
          setFieldTouched,
        }) => (
          <Form className="w-full grid sm:grid-cols-2 2xl:grid-cols-3 gap-x-3 gap-y-2 ">
            <GeneralSettingsFields values={values} updatePrfileLoading={updatePrfileLoading} errors={errors} touched={touched} handleBlur={handleBlur} handleChange={handleChange} setFieldTouched={setFieldTouched} setFieldValue={setFieldValue} t={t}/>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default memo(GeneralSettings);
