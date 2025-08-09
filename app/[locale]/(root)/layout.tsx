import AuthModal from "@/components/modals/auth";
import React from "react";

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div>
        <main>{children}</main>
      </div>
      <AuthModal />
    </>
  );
};

export default RootLayout;
