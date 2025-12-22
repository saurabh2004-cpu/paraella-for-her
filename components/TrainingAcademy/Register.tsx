"use client";

import { Form } from "../Ui/Form";
import { SubHeader } from "../Ui/SubHeader";

export function Register() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-16 py-8 bg-[#FDEFF3]">
      <div className="max-w-7xl mx-auto space-y-8">
        <SubHeader title="Register" />
        <p className="mx-auto text-[#F558A4] text-center">
          “Seats are limited. Register early to confirm your participation.”
        </p>
        <Form isRgister={true} />
      </div>
    </section>
  );
}
