import React from "react";
import { SubHeader } from "../Ui/SubHeader";
import { Form } from "../Ui/Form";

export const Join = () => {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto text-center space-y-6">
        <SubHeader title="Willing to Join?" />
        <p className="max-w-5xl mx-auto text-lg text-gray-900 leading-relaxed">
          Join hands with leading gynecologists and women’s health experts
          dedicated to spreading awareness and empowering women with the right
          knowledge for a healthier future.
        </p>
        <div className="text-left ">
          <Form space={true} btnText="Join Now" />
        </div>
      </div>
    </section>
  );
};
