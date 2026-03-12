import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchCountries, fetchStates } from '../../../redux/thunk/general.thunk';
import CustomInputField from '../../common/CustomInputField/CustomInputField';
import CustomDatePicker from '../../common/CustomDatePicker/CustomDatePicker';
import CustomDropdown from '../../common/CustomDropdown/CustomDropdown';
import CustomButton from '../../common/CustomButton/CustomButton';
import { NavLink } from 'react-router-dom';

const RegisterFields = ({ values,
    errors,
    touched,
    setFieldValue,
    handleChange,
    handleBlur, referralCode, signupLoading }) => {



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
            <div className="h-full overflow-y-scroll custom-scrollbar px-2 ">


                <CustomInputField
                    inputType="textField"
                    id="firstName"
                    name="firstName"
                    label="First Name"
                    placeholder="Enter your first name"
                    classInputField="!text-TextColor"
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
                    label="Last Name"
                    placeholder="Enter your last name"
                    classInputField="!text-TextColor"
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
                    label="Username"
                    placeholder="Enter your username"
                    // classInputField='!text-gray-500'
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
                    label="Email Address"
                    placeholder="Enter your email"
                    // classInputField='!text-gray-500'
                    classErrorText="text-danger-1000 text-xs"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    errorText={touched.email && errors.email}
                />
                <div className="mb-3">
                    <label className="block text-sm font-light mb-2">
                        Date Of Birth
                    </label>
                    <CustomDatePicker
                        value={values.dateOfBirth}
                        onChange={(date) => setFieldValue("dateOfBirth", date)}
                        placeholder="Select your date of birth"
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
                    DropdownWrapperClass="mb-3"
                    classLabel="text-sm !font-light text-foreground"
                    commonClass="bg-input text-gray-to-white-700 border-border  border border-solid focus:!border-secondary rounded-4xl overflow-hidden px-5 py-2 !min-h-11.5 !w-full !justify-between !rounded-4xl"
                    classContent="!bg-input p-1 border border-gray-300 min-w-35 w-full rounded-lg shadow-lg"
                    labels={'Country'}
                    label={'Country'}
                    classErrorText="text-danger-1000 text-xs"
                    classBtnArrow="w-5 h-5 text-gray-to-white-700"
                    classDropdownItem="text-gray-to-white-700 hover:bg-state-hover data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600"
                    selectedKeys={
                        values.countryId ? new Set([values.countryId]) : new Set()
                    }
                    selectedValue={values.countryId}
                    onSelectionChange={(value) => {

                        console.log(value, 'coubtr selectio');

                        setFieldValue("countryId", value)
                    }}
                    items={countriesList}
                />

                <CustomDropdown
                    DropdownWrapperClass='mb-3'
                    classLabel="text-sm !font-light text-foreground"
                    commonClass="bg-input text-gray-to-white-700 border-border  border border-solid focus:!border-secondary rounded-4xl overflow-hidden px-5 py-2 !min-h-11.5 !w-full !justify-between !rounded-4xl"
                    classContent="!bg-input p-1 border border-gray-300 min-w-35 w-full rounded-lg shadow-lg"
                    labels={'State'}
                    label={'Select state'}
                    classErrorText="text-danger-1000 text-xs"
                    classBtnArrow="w-5 h-5 text-gray-to-white-700"
                    classDropdownItem="text-gray-to-white-700 hover:bg-state-hover data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600"
                    selectedKeys={
                        values.stateId ? new Set([values.stateId]) : new Set()
                    }
                    selectedValue={values.stateId}
                    onSelectionChange={(value) => {

                        console.log(value, 'coubtr selectio');

                        setFieldValue("stateId", value)
                    }}
                    items={stateList}
                />
                <CustomInputField
                    inputType="passwordField"
                    id="password"
                    name="password"
                    label="Password"
                    classPasswordIcon="text-white"
                    placeholder="*******"
                    classErrorText="text-danger-1000 text-xs"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    errorText={touched.password && errors.password}
                />

                <CustomInputField
                    inputType="passwordField"
                    id="confirmPassword"
                    name="confirmPassword"
                    label="Confirm Password"
                    placeholder="*******"
                    classErrorText="text-danger-1000 text-xs"
                    value={values.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    errorText={touched.confirmPassword && errors.confirmPassword}
                />

                <CustomInputField
                    inputType="textField"
                    id="referralCode"
                    name="referralCode"
                    label="Referral Code"
                    placeholder="Enter referral code"
                    classErrorText="text-danger-1000 text-xs"
                    value={values.referralCode}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    isDisabled={!!referralCode}
                    isReadOnly={!!referralCode}
                />
            </div>
            <div className="col-span-2 mt-4">
                <CustomButton
                    type="submit"
                    buttonType="primary"
                    commonClass="!w-full !rounded-3xl "
                    classChildren={`!w-full`}
                    isLoading={signupLoading}
                    disabled={signupLoading}
                >
                    Sign Up
                </CustomButton>
            </div>

            <span className="col-span-2 block my-2 text-GreyText text-sm text-center">
                Don't have an account?{" "}
                <NavLink
                    to="?type=login"
                    className="text-primary no-underline font-medium  cursor-pointer hover:text-primary transition-all duration-300 ease-in-out"
                >
                    Login
                </NavLink>
            </span>
        </>
    )
}

export default RegisterFields