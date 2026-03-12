import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { userSignUp } from "../../../../redux/thunk/auth.thunk";
import { useLocation, useNavigate } from "react-router-dom";
import { formatDateToISO } from "../../../../constants/utility";
import { useEffect } from "react";
import { fetchCountries } from "../../../../redux/thunk/general.thunk";

const useRegister = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { signupLoading } = useSelector((state) => state.auth);
  const queryParams = new URLSearchParams(location.search);
  const referralCode = queryParams.get("referralCode");





  const registerSchema = Yup.object().shape({
    firstName: Yup.string()
      .trim()
      .required("First name is required")
      .min(3, "First name must be at least 3 characters long")
      .max(50, "First name cannot exceed 50 characters")
      .matches(/^[A-Za-z]{2,50}$/, "First name must contain only alphabets (A-Z, a-z)"),


    countryId: Yup.number()
      .typeError("Country is required")
      .required("Country is required")
      .positive("Invalid country selected")
      .integer(),

    stateId: Yup.number()
      .typeError("State is required")
      .required("State is required")
      .positive("Invalid state selected")
      .integer(),



    lastName: Yup.string()
      .trim()
      .required("Last name is required")
      .min(3, "Last name must be at least 3 characters long")
      .max(50, "Last name cannot exceed 50 characters")
      .matches(/^[A-Za-z]{2,50}$/, "Last name must contain only alphabets (A-Z, a-z)"),

    username: Yup.string()
      .trim()
      .required("User name is required")
      .min(3, 'User name must be at least 3 characters')
      .max(30, 'User name must not exceed 30 characters')
      .matches(/^[a-zA-Z0-9_]+$/, "Username must contain only alphabets (A-Z, a-z) "),

    email: Yup.string()
      .trim()
      .required("Email is required")
      .email("Invalid email format")
      .lowercase(),

    dateOfBirth: Yup.date()
      .required("Date of birth is required")
      .max(new Date(), "Date of birth cannot be in the future")
      .test('age-validation', 'You must be at least 13 years old', function (value) {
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

    password: Yup.string()
      .trim()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters")
      .max(20, "Password must not exceed 20 characters")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
        "Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character (@$!%*?&)"
      ),

    confirmPassword: Yup.string()
      .required("Confirm your password")
      .oneOf([Yup.ref("password"), null], "Passwords must match"),
  });
  const registerInitialValues = {
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    // phoneCode: '',
    // phone: '',
    dateOfBirth: null,
    password: "",
    confirmPassword: "",
    countryId: null,
    stateId: null,
    referralCode: referralCode ?? "",
  };

  const handleRegister = (values) => {
    const { password, firstName, lastName, dateOfBirth, username, email  , countryId , stateId} = values;
    const formattedDateOfBirth = formatDateToISO(dateOfBirth);
    const payload = {
      firstName,
      lastName,
      username,
      email,
      password,
      dateOfBirth: formattedDateOfBirth,
      referralCode: values.referralCode || undefined,
      countryId ,
      stateId
      
    };
    dispatch(userSignUp({ payload, navigate }));
  };

  return {
    registerSchema,
    registerInitialValues,
    handleRegister,
    signupLoading,
    referralCode,

  };
};

export default useRegister;
