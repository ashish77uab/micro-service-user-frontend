import moment from 'moment';
import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux';
import CustomLoadingIndicator from '../../../components/common/CustomLoadingIndicator/CustomLoadingIndicator';
import { Avatar } from '@heroui/react';

const ChatList = () => {

    const { queryDetailsLoading, queryThreadMessages } = useSelector(state => state.auth);


    const messagesEndRef = useRef(null);


    useEffect(() => {
        if (messagesEndRef?.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [queryThreadMessages]);


    return (
        <div className="flex-1 px-6 overflow-y-auto">
            <div className="mx-auto max-w-4xl space-y-6 py-6">

                {!queryDetailsLoading && queryThreadMessages?.map((msg) => {


                    const sender = msg?.adminId ? 'support' : 'user';
                    const name = sender === 'support' ? msg?.adminUser?.username : 'You';
                    const time = moment(msg?.createdAt).format('DD MMM YYYY, hh:mm A');
                    return (
                        <div
                            key={msg.id}
                            className={`flex gap-3 ${sender === "user" ? "flex-row-reverse" : ""
                                }`}
                        >
                            <Avatar className="h-8 w-8 shrink-0 bg-muted">

                                {sender === "support" ? "SA" : "U"}

                            </Avatar>

                            <div
                                className={`max-w-[75%] flex flex-col space-y-1 ${sender === "user"
                                    ? "items-end text-right"
                                    : ""
                                    }`}
                            >
                                <div className="flex items-center gap-2">
                                    {sender === "user" && (
                                        <span className="text-[10px] text-muted-foreground">
                                            {time}
                                        </span>
                                    )}
                                    <span className="text-xs font-semibold text-foreground">
                                        {name}
                                    </span>
                                    {sender === "support" && (
                                        <span className="text-[10px] text-muted-foreground">
                                            {time}
                                        </span>
                                    )}
                                </div>

                                <div
                                    className={`rounded-xl px-4 w-fit py-3 text-sm leading-relaxed ${sender === "user"
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-secondary text-secondary-foreground"
                                        }`}
                                >
                                    {msg.content}
                                </div>


                                {msg?.threadAttachements &&
                                    msg.threadAttachements.length > 0 && (
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            {msg.threadAttachements.map((att, i) => (
                                                <div
                                                    key={i}
                                                    className="overflow-hidden rounded-lg border border-border bg-secondary"
                                                >
                                                    <img
                                                        src={att.filePath}
                                                        alt='file'
                                                        className="h-32 w-44 object-cover"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                            </div>
                        </div>
                    )
                })}

                {queryDetailsLoading && <CustomLoadingIndicator />}

                <div ref={messagesEndRef} />
            </div>
        </div>
    )
}

export default ChatList