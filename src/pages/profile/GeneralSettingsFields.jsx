import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';

import { fetchCountries, fetchStates } from '../../redux/thunk/general.thunk';
import CustomInputField from '../../components/common/CustomInputField/CustomInputField';
import CustomDatePicker from '../../components/common/CustomDatePicker/CustomDatePicker';
import CustomDropdown from '../../components/common/CustomDropdown/CustomDropdown';
import CustomButton from '../../components/common/CustomButton/CustomButton';

const GeneralSettingsFields = ({ values,
    errors,
    touched,
    setFieldValue,
    handleChange,
    handleBlur, setFieldTouched, updatePrfileLoading, t }) => {



    const { countries, states } = useSelector((state) => state.general);

    const dispatch = useDispatch();



    const countriesList = Array.isArray(countries)
        ? countries.map(country => ({
            key: country?.id,
            label: country?.name,
        }))
        : [];


    const stateList = Array.isArray(states)
        ? states.map(state => ({
            key: state?.id,
            label: state?.name,
        }))
        : [];



    useEffect(() => {
        dispatch(fetchCountries());
    }, []);


    useEffect(() => {
        if (!values.countryId) return;
        dispatch(fetchStates({ countryId: values?.countryId }))

    }, [values.countryId, dispatch]);


    return (
        <>
            <CustomInputField
                inputType="textField"
                id="firstName"
                name="firstName"
                label={t("formFields.firstName")}
                placeholder={t("placeholders.firstName")}
                classLabelTitle="!font-light"
                classInputField=" !text-sm !font-light"
                classErrorText="text-danger-1000 text-xs"
                value={values.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                errorText={touched.firstName && errors.firstName}
            />

            <CustomInputField
                inputType="textField"
                id="lastName"
                name="lastName"
                label={t("formFields.lastName")}
                placeholder={t("placeholders.lastName")}
                classLabelTitle="!font-light"
                classInputField=" !text-sm !font-light"
                classErrorText="text-danger-1000 text-xs"
                value={values.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
                errorText={touched.lastName && errors.lastName}
            />
            <CustomInputField
                inputType="textField"
                id="username"
                name="username"
                label={t("formFields.userName")}
                placeholder={t("placeholders.userName")}
                classLabelTitle="!font-light"
                classInputField=" !text-sm !font-light"
                classErrorText="text-danger-1000 text-xs"
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
                errorText={touched.username && errors.username}
            />

            <CustomInputField
                inputType="textField"
                id="email"
                name="email"
                label={t("formFields.emailAddress")}
                placeholder={t("placeholders.emailAddress")}
                classLabelTitle="!font-light"
                classInputField=" !text-sm !font-light"
                classErrorText="text-danger-1000 text-xs"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                errorText={touched.email && errors.email}
            />

            <CustomInputField
                inputType="phone"
                id="phone"
                name="phone"
                label={t("formFields.contact")}
                placeholder={t("placeholders.contact")}
                classLabelTitle="!font-light"
                classInputField="!text-white !text-sm !font-light"
                classErrorText="text-danger-1000 text-xs"
                value={values.phone}
                setFieldTouched={setFieldTouched}
                setFieldValue={setFieldValue}
                errorText={touched.phone && errors.phone}
                countryCode={values.phoneCode}
            />

            <div className="mb-3">
                <label className="block text-sm font-light mb-2">
                    {t("formFields.dateOfBirth")}
                </label>
                <CustomDatePicker
                    value={values.dateOfBirth}
                    onChange={(date) => setFieldValue("dateOfBirth", date)}
                    placeholder={t("placeholders.dateOfBirth")}
                    isInvalid={touched.dateOfBirth && errors.dateOfBirth}
                    isRequired={true}
                    classInputField="!text-sm !font-light"
                    minAge={18}
                    maxAge={100}
                    errorText={touched.dateOfBirth && errors.dateOfBirth}
                />
                {/* {touched.dateOfBirth && errors.dateOfBirth && (
                <p className="text-danger-1000 text-xs mt-1">
                  {errors.dateOfBirth}
                </p>
              )} */}
            </div>
            <CustomDropdown
                classLabel="text-sm !font-light text-foreground"
                commonClass="bg-input text-gray-to-white-700 border-border  border border-solid focus:!border-secondary rounded-4xl overflow-hidden px-5 py-2 !min-h-11.5 !w-full !justify-between !rounded-4xl"
                classContent="!bg-input p-1 border border-gray-300 min-w-35 w-full rounded-lg shadow-lg"
                labels={t("formFields.country")}
                label={t("placeholders.country")}
                classErrorText="text-danger-1000 text-xs"
                classBtnArrow="w-5 h-5 text-gray-to-white-700"
                classDropdownItem="text-gray-to-white-700 hover:bg-state-hover data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600"
                // selectedKeys={
                //     values.countryId ? new Set([values.countryId]) : new Set()
                // }
                selectedValue={values.countryId}
                onSelectionChange={(value) => setFieldValue("countryId", value)}
                items={countriesList}
            />

            <CustomDropdown
                DropdownWrapperClass='mb-3 z-0'
                classLabel="text-sm !font-light text-foreground"
                commonClass="bg-input text-gray-to-white-700 border-border  border border-solid focus:!border-secondary rounded-4xl overflow-hidden px-5 py-2 !min-h-11.5 !w-full !justify-between !rounded-4xl"
                classContent="!bg-input p-1 border border-gray-300 min-w-35 w-full rounded-lg shadow-lg"
                labels={'State'}
                label={'Select state'}
                classErrorText="text-danger-1000 text-xs"
                classBtnArrow="w-5 h-5 text-gray-to-white-700"
                classDropdownItem="text-gray-to-white-700 hover:bg-state-hover data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600"
                // selectedKeys={
                //     values.stateId ? new Set([values.stateId]) : new Set()
                // }
                selectedValue={values.stateId}
                onSelectionChange={(value) => {

                    console.log(value, 'coubtr selectio');

                    setFieldValue("stateId", value)
                }}
                items={stateList}
            />
            <div className=" max-sm:col-span-1 sm:col-span-2 2xl:col-span-3 mt-2.5">
                <div className="flex items-center gap-4">
                    <CustomButton
                        type="submit"
                        buttonType="primary"
                        commonClass="max-sm:!w-full !min-w-[7.063rem]"
                        classChildren="max-sm:!w-full"
                        isLoading={updatePrfileLoading}
                        disabled={updatePrfileLoading}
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
        </>
    )
}

export default GeneralSettingsFields