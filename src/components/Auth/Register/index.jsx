import React from "react";
import { Formik, Form } from "formik";
import CustomInputField from "../../common/CustomInputField/CustomInputField";
import CustomButton from "../../common/CustomButton/CustomButton";
import { Link } from "@heroui/react";
import useRegister from "./hooks/useRegister";
import { NavLink } from "react-router-dom";
import CustomDatePicker from "../../common/CustomDatePicker/CustomDatePicker";
import CustomDropdown from "../../common/CustomDropdown/CustomDropdown";
import RegisterFields from "./RegisterFields";

const Register = () => {
  const {
    registerInitialValues,
    signupLoading,
    registerSchema,
    handleRegister,
    referralCode,
    
  } = useRegister();

  return (
    <div className="!bg-transparent sm:!bg-card rounded-xl sm:rounded-none sm:rounded-tr-xl sm:rounded-br-xl p-3 sm:p-4 flex flex-col items-center justify-start gap-2.5 w-full min-h-full ">
      <h2 className="text-2xl text-center font-semibold">Sign Up</h2>
      <p className="text-sm text-gray-to-white-700 mb-4">
        Hello, Let's start the journey!
      </p>

      <Formik
        initialValues={registerInitialValues}
        validationSchema={registerSchema}
        onSubmit={handleRegister}
      >
        {({
          values,
          errors,
          touched,
          setFieldValue,
          handleChange,
          handleBlur,
        }) => (
          <Form className="w-full h-[74%] md:px-12 px-2">
            <RegisterFields values={values} errors={errors} touched={touched} setFieldValue={setFieldValue} handleBlur={handleBlur} handleChange={handleChange} signupLoading={signupLoading} referralCode={referralCode} />
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Register;
