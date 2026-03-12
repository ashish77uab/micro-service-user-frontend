import { useFormik } from 'formik'
import React, { useEffect } from 'react'
import CustomForm from '../../../components/common/CustomForm/CustomForm'
import { createQueryInitialValues, createQueryValidationSchema } from '../constants'
import { createSupportQueryThunk } from '../../../redux/thunk/auth.thunk'


import { ImageIcon, Paperclip, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'


const CreateQueryModal = () => {



    const { createSupportLoading, createSupportSuccess } = useSelector((state) => state.auth);

    const navigate = useNavigate();





    const dispatch = useDispatch();


    const handleSubmitFunc = (values) => {
        dispatch(createSupportQueryThunk(values))
    };



    useEffect(() => {
        if (createSupportSuccess) navigate(`/support/view-resolution/${createSupportSuccess?.mainThread?.id}`)
    }, [createSupportSuccess, navigate])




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
            extraProps: {
                classInnerWrapper: 'rounded-lg',
                classInputWrapper: 'rounded-lg',
                classInputField: 'py-2'
            }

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
            <div className='bg-accent relative rounded-xl p-2'>
                <div className="flex w-full justify-center flex-col  items-center">
                    <div
                        role="button"
                        className=" h-4 w-4 bg-gray-to-white-300 absolute top-2 right-2 cursor-pointer  rounded-full flex justify-center items-center"
                        onClick={() => validation.setFieldValue('file', null)}
                    >
                        <X className='text-background' size={15} />
                    </div>

                    <img
                        alt="file"
                        className="uploaded-image rounded-xl mb-1"
                        src={
                            typeof file !== "string" ? URL.createObjectURL(file) : file
                        }
                    />
                </div>
                <div className='flex justify-center items-center gap-2'>

                    <ImageIcon className="h-4 w-4 text-muted-foreground" />
                    <span className="flex-1 text-sm text-foreground">{file?.name}</span>
                </div>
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