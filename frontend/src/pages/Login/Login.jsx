import React, { useState } from "react";
import AuthHero from "./AuthHero";
import AuthFormCard from "./AuthFormCard";
import AuthBenefitsCard from "./AuthBenefitsCard";

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <>
      <AuthHero isRegister={isRegister} />

      <section className="bg-[#FFF9F7] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10 items-stretch max-w-5xl mx-auto">
            <AuthFormCard
              isRegister={isRegister}
              setIsRegister={setIsRegister}
            />
            <AuthBenefitsCard />
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;