"use client";

import Image from "next/image";
import Link from "next/link";
import { useFormik } from "formik";
import { object, ref, string } from "yup";
import { toast } from "sonner";

export default function ResetPasswordPage() {
  const form = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: object({
      password: string()
        .required("Password is required")
        .min(8, "Use at least 8 characters"),
      confirmPassword: string()
        .required("Please confirm your password")
        .oneOf([ref("password")], "Passwords must match"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            password: values.password,
            confirmPassword: values.confirmPassword,
          }),
        });

        const data = await response.json();
        if (response.ok) {
          toast.success(data.msg);
        } else {
          toast.error(data.msg);
        }
      } catch (error) {
        toast.error("Something went wrong. Please try again.");
      }
    },
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5faff] bg-[radial-gradient(ellipse_at_top_left,#dbeafe,transparent_50%),radial-gradient(ellipse_at_bottom_right,#dbeafe,transparent_50%)] px-4 py-10">
      <section
        aria-labelledby="reset-password-title"
        className="w-full max-w-[520px] rounded-[32px] bg-white p-6 text-[#071B3D] shadow-[0_18px_50px_rgba(7,27,61,0.08)] sm:p-10"
      >
        <Image
          src="/images/Logo.png"
          alt="SkillsPoints"
          width={200}
          height={200}
          className="mx-auto mb-6 h-auto w-40"
          priority
        />
        <h1
          id="reset-password-title"
          className="text-center text-2xl font-semibold"
        >
          Reset your password
        </h1>
        <p className="mt-3 text-center text-sm leading-6 text-[#56637A]">
          Enter and confirm your new password.
        </p>

        <form
          onSubmit={form.handleSubmit}
          className="mt-8 space-y-5"
          noValidate
        >
          {(
            [
              { name: "password", label: "New password" },
              { name: "confirmPassword", label: "Confirm password" },
            ] as const
          ).map(({ name, label }) => (
            <div key={name}>
              <label htmlFor={name} className="mb-2 block text-sm font-medium">
                {label}
              </label>
              <input
                id={name}
                name={name}
                type="password"
                autoComplete="new-password"
                placeholder={label}
                value={form.values[name]}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                aria-invalid={Boolean(form.touched[name] && form.errors[name])}
                aria-describedby={
                  form.touched[name] && form.errors[name]
                    ? `${name}-error`
                    : undefined
                }
                className="h-14 w-full rounded-xl border border-[#D8E1EF] bg-white px-4 outline-none transition placeholder:text-[#A2AEC0] focus:border-[#4788F9] focus:ring-2 focus:ring-[#4788F9]/25 aria-invalid:border-red-500"
              />
              {form.touched[name] && form.errors[name] && (
                <p id={`${name}-error`} className="mt-2 text-sm text-red-500">
                  {form.errors[name]}
                </p>
              )}
            </div>
          ))}
          <button
            type="submit"
            className="h-12 w-full rounded-xl bg-[#4788F9] font-semibold text-white transition hover:bg-[#3677E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4788F9]"
          >
            Reset password
          </button>
        </form>

        <Link
          href="/signin"
          className="mt-6 block text-center text-sm font-medium text-[#56637A] underline underline-offset-4"
        >
          Back to sign in
        </Link>
      </section>
    </main>
  );
}
