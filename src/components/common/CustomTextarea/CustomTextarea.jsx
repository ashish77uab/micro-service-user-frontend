import React from 'react'
import {Textarea} from "@heroui/react";

const  CustomTextarea=({className ,setMessage,message, ...props}) =>{
  return (
   
        <Textarea 
        value={message}
        onChange={(e) => setMessage(e.target.value)} 
        variant="underlined" 
        labelPlacement="inside"
        className={`max-w-xs ${className} `} 
        minRows="1" 
        maxRows="1"
        label="" 
        placeholder="Enter your description"
        data-focus='false'
        classNames={{
            base: "!h-auto min-h-[2rem] flex-col items-start justify-center ",
            input: "focus:outline-none placeholder:text-foreground resize-none ",
            inputRrapper:'!px-2'
        }}
        {...props}
        />
  )
}

export default CustomTextarea