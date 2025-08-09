import React, { Dispatch, SetStateAction } from "react";
import { RenderContent } from "./types";

interface Props {
  setContent: Dispatch<SetStateAction<RenderContent>>;
  setDisabled: Dispatch<SetStateAction<boolean>>;
}

const ForgotPassword = ({ setContent, setDisabled }: Props) => {
  return <div>ForgotPassword</div>;
};

export default ForgotPassword;
