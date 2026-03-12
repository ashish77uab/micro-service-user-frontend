import React from 'react'

const FaqDataModal = ({ title = "FAQs", data = [] }) => {
    return (
        <div className="flex flex-col gap-6 text-foreground py-4 max-h-[70vh] overflow-y-auto custom-scrollbar">

            {/* Header */}
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-2xl font-bold">{title}</h2>
            </div>

            {/* FAQ Items */}
            <div className="space-y-6">
                {data.map((item, index) => (
                    <div key={index}>

                        {/* Question */}
                        <h3 className="font-semibold text-base mb-2">
                            {item.question}
                        </h3>

                        {/* Paragraph Content */}
                        {item.content?.map((text, i) => (
                            <p
                                key={`content-${i}`}
                                className="text-sm text-muted-foreground mb-2"
                            >
                                {text}
                            </p>
                        ))}

                        {/* Primary List */}
                        {item.list && (
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 mb-3">
                                {item.list.map((li, i) => (
                                    <li key={`list-${i}`}>{li}</li>
                                ))}
                            </ul>
                        )}

                        {/* Extra Paragraph Content */}
                        {item.extraContent?.map((text, i) => (
                            <p
                                key={`extra-content-${i}`}
                                className="text-sm text-muted-foreground mb-2"
                            >
                                {text}
                            </p>
                        ))}

                        {/* Extra List */}
                        {item.extraList && (
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 mb-3">
                                {item.extraList.map((li, i) => (
                                    <li key={`extra-list-${i}`}>{li}</li>
                                ))}
                            </ul>
                        )}

                        {/* Sections (Power Play / Flex Play type blocks) */}
                        {item.sections?.map((section, sIndex) => (
                            <div key={`section-${sIndex}`} className="mb-3">
                                {section.title && (
                                    <p className="text-sm font-semibold text-foreground mb-2">
                                        {section.title}
                                    </p>
                                )}

                                {section.list && (
                                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                        {section.list.map((li, i) => (
                                            <li key={`section-list-${i}`}>{li}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}

                    </div>
                ))}
            </div>
        </div>
    );
};


export default FaqDataModal