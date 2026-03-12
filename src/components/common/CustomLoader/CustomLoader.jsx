import React from "react";
import { Spinner } from "@heroui/spinner";


const CustomLoader = () => (
    <>  <Spinner classNames={{ label: "text-foreground mt-4 text-white" }} label="wave" variant="wave" /></>
);

export default CustomLoader;
