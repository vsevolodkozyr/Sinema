"use client";

import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import { FieldSet } from "@/components/ui/field";
import { FormField } from "@/components/ui/FormField";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";

import { useRouter } from "next/navigation";
import React from "react";
import { Controller, useForm } from "react-hook-form";

interface MovieForm {
  title: string;
  description: string;
  duration: number;
  releaseDate: string;
  ageRatingIds: number[];
  movieLanguages: { languageCode: string; isActive: number }[];
  movieGenres: string[];
  movieCountries: string[];
  posterUrl: string;
  trailerUrl: string;
}
const frameworks = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const;
export function MovieForm() {
  const router = useRouter();
  const anchor = useComboboxAnchor();
  const {
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
    setError,
    clearErrors,
  } = useForm<MovieForm>({
    defaultValues: {},
  });

  const onSubmit = async (values: MovieForm) => {
    clearErrors("root");

    // try {
    //   const { error } = await authClient.signIn.email({
    //     email: values.email.trim(),
    //     password: values.password,
    //   });

    //   if (error) {
    //     setError("root.server", {
    //       type: "server",
    //       message:
    //         error.status === 401
    //           ? "Invalid email or password."
    //           : error.status === 429
    //             ? "Too many attempts. Please try again later."
    //             : "Unable to log in. Please try again.",
    //     });

    //     return;
    //   }

    //   router.replace("/");
    //   router.refresh();
    // } catch {
    //   setError("root.server", {
    //     type: "network",
    //     message: "Unable to connect. Please try again.",
    //   });
    // }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`w-full`}>
      <FieldSet className="gap-2">
        <Controller
          control={control}
          name="title"
          rules={{
            required: "Title is required",
          }}
          render={({ field, fieldState }) => {
            return (
              <FormField
                label="Title"
                htmlFor={field.name}
                errorMessage={fieldState.error?.message}
                isValidationError={fieldState.invalid}
              >
                <InputGroup
                  hSize={"56"}
                  aria-disabled={field.disabled}
                  aria-invalid={fieldState.invalid}
                >
                  <InputGroupInput
                    id={field.name}
                    type={"text"}
                    placeholder="Enter movie title"
                    {...field}
                  />
                </InputGroup>
              </FormField>
            );
          }}
        />
        <Controller
          control={control}
          name="description"
          rules={{
            required: "Description is required",
          }}
          render={({ field, fieldState }) => {
            return (
              <FormField
                label="Description"
                htmlFor={field.name}
                errorMessage={fieldState.error?.message}
                isValidationError={fieldState.invalid}
              >
                <Textarea
                  {...field}
                  placeholder="Enter movie description"
                ></Textarea>
              </FormField>
            );
          }}
        />
        <Controller
          control={control}
          name="description"
          rules={{
            required: "Description is required",
          }}
          render={({ field, fieldState }) => {
            return (
              <FormField
                label="Description"
                htmlFor={field.name}
                errorMessage={fieldState.error?.message}
                isValidationError={fieldState.invalid}
              >
                <Combobox multiple autoHighlight items={frameworks}>
                  <ComboboxChips ref={anchor} className="w-full max-w-xs">
                    <ComboboxValue>
                      {(values) => (
                        <React.Fragment>
                          {values.map((value: string) => (
                            <ComboboxChip key={value}>{value}</ComboboxChip>
                          ))}
                          <ComboboxChipsInput />
                        </React.Fragment>
                      )}
                    </ComboboxValue>
                  </ComboboxChips>
                  <ComboboxContent anchor={anchor}>
                    <ComboboxEmpty>No items found.</ComboboxEmpty>
                    <ComboboxList>
                      {(item) => (
                        <ComboboxItem key={item} value={item}>
                          {item}
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              </FormField>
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
          {isSubmitting ? "Logging in..." : "Log in"}
        </Button>
      </FieldSet>
    </form>
  );
}
