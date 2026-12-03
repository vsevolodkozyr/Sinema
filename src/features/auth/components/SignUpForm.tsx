"use client";

import { Controller, useForm } from "react-hook-form";
import { FieldSet } from "../../../components/ui/field";
import { FormField } from "../../../components/ui/FormField";
import {
  InputGroup,
  InputGroupInput,
} from "../../../components/ui/input-group";
import { PasswordInput } from "./PasswordInput";
import { Button } from "../../../components/ui/button";
import { useRouter } from "next/navigation";
import { authClient } from "@/features/auth/api/auth-client";
export interface RegisterForm {
  email: string;
  password: string;
  username: string;
  confirmPassword: string;
}
export function SignUpForm() {
  const router = useRouter();

  const {
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
    watch,
    setError,
    clearErrors,
    getValues,
  } = useForm<RegisterForm>({
    defaultValues: {
      email: "",
      password: "",
      username: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: RegisterForm) => {
    clearErrors("root");

    try {
      const { error } = await authClient.signUp.email({
        email: values.email.trim(),
        username: values.username.trim(),
        name: values.username.trim(),
        password: values.password,
      });

      if (error) {
        switch (error.code) {
          case "USERNAME_IS_ALREADY_TAKEN":
            setError("username", {
              type: "server",
              message: "This username is already taken.",
            });
            break;

          case "USER_ALREADY_EXISTS":
            setError("email", {
              type: "server",
              message: "Unable to register with this email.",
            });
            break;

          default:
            setError("root.server", {
              type: "server",
              message:
                error.status === 429
                  ? "Too many attempts. Please try again later."
                  : "Unable to create your account. Please try again.",
            });
        }

        return;
      }

      router.replace("/");
      router.refresh();
    } catch {
      setError("root.server", {
        type: "network",
        message: "Unable to connect. Please try again.",
      });
    }
  };

  const passwordValue = watch("password");
  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`w-full`}>
      <FieldSet className="gap-2">
        <Controller
          control={control}
          name="username"
          rules={{
            required: "Username is required",
            minLength: {
              value: 3,
              message: "Username must be at least 3 characters",
            },
            maxLength: {
              value: 30,
              message: "Username must not exceed 30 characters",
            },
            pattern: {
              value: /^[a-zA-Z0-9_.]+$/,
              message: "Use letters, numbers, underscores or dots",
            },
          }}
          render={({ field, fieldState }) => {
            return (
              <FormField
                label="Username"
                htmlFor="username"
                isValidationError={fieldState.invalid}
                errorMessage={fieldState.error?.message}
              >
                <InputGroup
                  hSize={"56"}
                  aria-disabled={field.disabled}
                  aria-invalid={fieldState.invalid}
                >
                  <InputGroupInput
                    id="username"
                    type={"text"}
                    placeholder="Enter your name"
                    {...field}
                  />
                </InputGroup>
              </FormField>
            );
          }}
        />
        <Controller
          control={control}
          name="email"
          rules={{
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          }}
          render={({ field, fieldState }) => {
            return (
              <FormField
                label="Email"
                htmlFor="email"
                errorMessage={fieldState.error?.message}
                isValidationError={fieldState.invalid}
              >
                <InputGroup
                  hSize={"56"}
                  aria-disabled={field.disabled}
                  aria-invalid={fieldState.invalid}
                >
                  <InputGroupInput
                    id="email"
                    type={"email"}
                    placeholder="Enter your email"
                    {...field}
                  />
                </InputGroup>
              </FormField>
            );
          }}
        />
        <Controller
          control={control}
          name="password"
          rules={{
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          }}
          render={({ field, fieldState }) => {
            return (
              <PasswordInput
                field={field}
                fieldState={fieldState}
                label="Password"
                placeholder="Create a password"
              />
            );
          }}
        />
        <Controller
          control={control}
          name="confirmPassword"
          rules={{
            required: "Please confirm your password",
            validate: (value) =>
              value === getValues("password") || "Passwords do not match",
          }}
          render={({ field, fieldState }) => {
            return (
              <PasswordInput
                field={field}
                fieldState={fieldState}
                label="Confirm Password"
                placeholder="Confirm your password"
                hideDescription
              />
            );
          }}
        />
        {errors.root?.server?.message && (
          <p role="alert" className="typo-label-s text-error-500">
            {errors.root.server.message}
          </p>
        )}
        <Button
          type="submit"
          size="xl-3"
          className="w-full mb-3"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating account..." : "Sign up"}
        </Button>
      </FieldSet>
    </form>
  );
}
