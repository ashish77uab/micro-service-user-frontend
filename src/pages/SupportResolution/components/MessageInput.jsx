import {
    Send,
    Paperclip,
    X,
    FileText,
} from 'lucide-react';
import React, { useRef, useState } from 'react'
import CustomButton from '../../../components/common/CustomButton/CustomButton';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { createSupportMessageThunk } from '../../../redux/thunk/auth.thunk';
import CustomInputField from '../../../components/common/CustomInputField/CustomInputField';
import moment from 'moment';

const MessageInput = () => {


    const { queryId: id } = useParams();

    const [input, setInput] = useState("");
    const [attachments, setAttachments] = useState(null);
    const { queryThreadMessages, userData, queryDetailsData, reOpenedQuery } = useSelector(state => state.auth);


    const dispatch = useDispatch();


    const fileInputRef = useRef(null);



    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const isImage = file.type.startsWith("image/");
        const isVideo = file.type.startsWith("video/");

        setAttachments({
            file: file,
            preview: isImage || isVideo ? URL.createObjectURL(file) : null,
            type: isImage ? "image" : isVideo ? "video" : "document",
        })

        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const removeAttachment = () => {
        setAttachments(null);
    };

    const handleSend = () => {
        if (!input?.trim() && attachments.length === 0) return;

        const data = {
            threadId: id,
            message: input,
            file: attachments?.file
        }



        dispatch(createSupportMessageThunk(data))

        const newMsg = {
            id: queryThreadMessages.length + 1,
            userId: userData?.id,
            adminId: null,
            threadId: id,
            content: input,
            adminRead: false,
            userRead: true,
            createdAt: moment().utc(),
            updatedAt: moment().utc(),
            threadAttachements: [attachments],
            adminUser: null,
            user: {
                username: userData?.username,
            }
        };

        setInput("");
        setAttachments(null);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const formatSize = (bytes) => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / 1048576).toFixed(1)} MB`;
    };




    return (
        <>

            {attachments?.preview && (
                <div className="border-t  border-border  px-6 py-3">
                    <div className="mx-auto flex max-w-3xl gap-2 overflow-x-auto">

                        <div

                            className="group relative flex shrink-0 items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2"
                        >
                            {attachments.type === "image" && attachments.preview ? (
                                <img
                                    src={attachments.preview}
                                    alt={attachments.file.name}
                                    className="h-10 w-10 rounded object-cover"
                                />
                            ) : attachments.type === "video" && attachments.preview ? (
                                <video
                                    src={attachments.preview}
                                    className="h-10 w-10 rounded object-cover"
                                />
                            ) : (
                                <div className="flex h-10 w-10 items-center justify-center rounded bg-muted">
                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                </div>
                            )}

                            <div className="min-w-0">
                                <p className="max-w-[120px] truncate text-xs font-medium text-foreground">
                                    {attachments.file.name}
                                </p>
                                <p className="text-[10px] text-gray-to-white-600">
                                    {formatSize(attachments.file.size)}
                                </p>
                            </div>

                            <button
                                onClick={removeAttachment}
                                className="ml-1 rounded-full p-0.5 text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        </div>

                    </div>
                </div>
            )}

            {(['active', 'reopened'].includes(queryDetailsData?.mainThread?.status) || Number(reOpenedQuery?.threadId) === Number(id)) && <div className="border-t border-border  px-6 py-4">
                <div className="mx-auto flex justify-center items-center gap-3">
                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept="image/*,video/*,.pdf,.doc,.docx,.txt"
                        onChange={handleFileChange}
                        className="hidden"
                    />

                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className=" rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                        <Paperclip className="h-5 w-5" />
                    </button>




                    <CustomInputField
                        inputType='textField'
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type your message..."
                        classFormControl='flex-1 !mb-0'
                    />


                    <CustomButton
                        onClick={handleSend}
                        disabled={!input?.trim()}
                        size="icon"
                        className="mb-1 h-10 !min-w-12 shrink-0 rounded-xl bg-primary text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
                    >
                        <Send className="h-4 w-4" />
                    </CustomButton>
                </div>
            </div>}
        </>
    )
}

export default MessageInput