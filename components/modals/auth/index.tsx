"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useAuthModal } from "@/hooks/use-modals";
import { useEffect, useState } from "react";
import Login from "./login";
import { RenderContent } from "./types";
import Register from "./register";
import ForgotPassword from "./forgot-password";

const AuthModal = () => {
  const { open, setOpen } = useAuthModal();
  const [disabled, setDisabled] = useState(false);
  const [content, setContent] = useState<RenderContent>("register");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        {content === "login" ? (
          <Login setContent={setContent} setDisabled={setDisabled} />
        ) : content === "register" ? (
          <Register setDisabled={setDisabled} setContent={setContent} />
        ) : (
          <ForgotPassword setDisabled={setDisabled} setContent={setContent} />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
