import React from "react";
import { Form } from "formik";
import CustomInputField from "../CustomInputField/CustomInputField";
import CustomButton from "../CustomButton/CustomButton";


const CustomForm = ({
    formik,               // entire useFormik object
    fields = [],          // array of field configs
    submitText = "Submit",
    isLoading = false,
    customComponent = null,
}) => {
    const {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,

        
    } = formik ?? {};

    return (
        <form onSubmit={formik?.handleSubmit}>
            {fields.map((field) => (
                <CustomInputField
                    key={field?.name}
                    inputType={field?.inputType}
                    id={field?.name}
                    name={field?.name}
                    label={field?.label}
                    placeholder={field?.placeholder}
                    value={values[field?.name]}
                    onChange={field?.customHandleChange ?? handleChange}
                    onBlur={handleBlur}
                    errorText={
                        touched[field?.name] && errors[field?.name]
                    }
                    {...field?.extraProps}
                />
            ))}

            {customComponent}

            <CustomButton
                isLoading={isLoading}
                disabled={isLoading}
                type="submit"
                buttonType="primary"
                commonClass="!w-full"
                classChildren="!w-full"
                className='mt-4'
            >
                {submitText}
            </CustomButton>
        </form>
    );
};

export default CustomForm;