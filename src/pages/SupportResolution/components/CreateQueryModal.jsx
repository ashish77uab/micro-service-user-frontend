import { useFormik } from 'formik'
import React from 'react'
import CustomForm from '../../../components/common/CustomForm/CustomForm'
import { createQueryInitialValues, createQueryValidationSchema } from '../constants'
import { createSupportQueryThunk } from '../../../redux/thunk/auth.thunk'


import { Paperclip, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux'


const CreateQueryModal = () => {



    const { createSupportLoading, createSupportSuccess } = useSelector((state) => state.auth);






    const dispatch = useDispatch();


    const handleSubmitFunc = (values) => {
        dispatch(createSupportQueryThunk(values))
    };


    const validation = useFormik({
        initialValues: createQueryInitialValues,
        validationSchema: createQueryValidationSchema,
        onSubmit: handleSubmitFunc
    })




    const supportFormFields = [
        {
            name: "subject",
            label: "Subject",
            placeholder: "Enter subject",
            inputType: "textField",

        },
        {
            name: "message",
            label: "Message",
            placeholder: "Enter your message",
            inputType: "textArea", // make sure CustomInputField supports this,
            type: 'textarea',
            extraProps: {
                rows: 4,
                endContent: <div>
                    <label htmlFor="file"><Paperclip size={20} /></label>
                    <input onChange={(e) => validation?.setFieldValue('file', e.currentTarget.files[0])} type="file" name="file" id="file" hidden />
                </div>,
                classEndContent: 'mr-3'
            },
        },
    ];


    const file = validation?.values?.file;

    const fileThumbnail = <>
        {file && (
            <div className="flex w-full justify-center flex-col items-center">
                <div className="flex w-full justify-between">
                    <div className="">{file?.name}</div>
                    <div
                        role="button"
                        className="close-icon"
                        onClick={() => validation.setFieldValue('file', null)}
                    >
                        <X />
                    </div>
                </div>
                <img
                    alt="file"
                    className="uploaded-image"
                    src={
                        typeof file !== "string" ? URL.createObjectURL(file) : file
                    }
                />
            </div>
        )}
    </>



    return (
        <div className='m-6'>
            <CustomForm isLoading={createSupportLoading} customComponent={fileThumbnail} fields={supportFormFields} formik={validation} />
        </div>
    )
}

export default CreateQueryModal