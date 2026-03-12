
import * as Yup from "yup";

export const QUERY_STATUS = {
    PENDING: "pending",
    ACTIVE: "active",
    RESOLVED: "resolved",
    REOPENED: "reopened",
};


export const statusFilterOptions = [
    {
        label: "All",
        value: null,
    },
    {
        label: "Pending",
        value: QUERY_STATUS.PENDING,
    },
    {
        label: "Active",
        value: QUERY_STATUS.ACTIVE,
    },
    {
        label: "Resolved",
        value: QUERY_STATUS.RESOLVED,
    },
    {
        label: "Reopened",
        value: QUERY_STATUS.REOPENED,
    },
]



export const createQueryInitialValues = {
    subject: '',
    message: '',
    file: null
}





export const createQueryValidationSchema = Yup.object().shape({
    subject: Yup.string()
        .required('Subject is required'),

    message: Yup.string()
        .required('Message is required'),
});