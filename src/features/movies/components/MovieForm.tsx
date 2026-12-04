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
  ComboboxInput,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import { FieldSet } from "@/components/ui/field";
import { FormField } from "@/components/ui/FormField";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";

import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import type { IAgeRating } from "@/server/modules/movies/movie.types";
import { useMovieParams } from "../hooks/useMovieParams";
import {
  useGetCountries,
  useGetLanguages,
} from "../hooks/useCountriesLanguages";

interface MovieForm {
  title: string;
  description: string;
  duration: number;
  releaseDate: string;
  ageRatingId: number | null;
  movieLanguages: { languageCode: string; isActive: number }[];
  movieGenres: string[];
  movieCountries: string[];
  posterUrl: string;
  trailerUrl: string;
}

export function MovieForm() {
  const router = useRouter();
  const genreAnchor = useComboboxAnchor();

  const { data, error, isLoading, isValidating, mutate } = useMovieParams();
  const {} = useGetCountries();
  const {} = useGetLanguages();

  const loadingOptions = !data && (isLoading || isValidating);
  const optionsUnavailable = !data && !!error && !loadingOptions;
  const genres = data?.genres.map((genre) => genre.name) ?? [];
  const ageRatings = data?.ageRatings ?? [];

  function optionsDescription(label: string) {
    if (loadingOptions) return `Loading ${label}…`;
    if (optionsUnavailable) return `Couldn't load ${label}.`;
    return "";
  }

  const retryOptions = optionsUnavailable && (
    <Button type="button" variant="text" onClick={() => void mutate()}>
      Retry
    </Button>
  );

  const {
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
    setError,
    clearErrors,
  } = useForm<MovieForm>({
    defaultValues: { movieGenres: [], ageRatingId: null },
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
          name="movieGenres"
          rules={{ required: "Select at least one genre." }}
          render={({ field, fieldState }) => (
            <FormField
              label="Genres"
              htmlFor={field.name}
              description={optionsDescription("genres")}
              renderNextToDesc={retryOptions}
              isValidationError={!!data && fieldState.invalid}
              errorMessage={fieldState.error?.message}
            >
              <Combobox
                multiple
                autoHighlight
                items={genres}
                disabled={!data || field.disabled}
                value={field.value}
                onValueChange={field.onChange}
              >
                <ComboboxChips ref={genreAnchor} className="w-full max-w-xs">
                  {field.value.map((genre) => (
                    <ComboboxChip key={genre}>{genre}</ComboboxChip>
                  ))}
                  <ComboboxChipsInput
                    id={field.name}
                    ref={field.ref}
                    onBlur={field.onBlur}
                    aria-invalid={!!data && fieldState.invalid}
                    placeholder="Select genres"
                  />
                </ComboboxChips>
                <ComboboxContent anchor={genreAnchor}>
                  <ComboboxEmpty>No genres found.</ComboboxEmpty>
                  <ComboboxList>
                    {(genre: string) => (
                      <ComboboxItem key={genre} value={genre}>
                        {genre}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </FormField>
          )}
        />
        <Controller
          control={control}
          name="ageRatingId"
          rules={{ required: "Select an age rating." }}
          render={({ field, fieldState }) => (
            <FormField
              label="Age rating"
              htmlFor={field.name}
              description={optionsDescription("age ratings")}
              renderNextToDesc={retryOptions}
              isValidationError={!!data && fieldState.invalid}
              errorMessage={fieldState.error?.message}
            >
              <Combobox
                autoHighlight
                items={ageRatings}
                disabled={!data || field.disabled}
                value={
                  ageRatings.find((rating) => rating.id === field.value) ?? null
                }
                onValueChange={(rating) => field.onChange(rating?.id ?? null)}
                itemToStringLabel={(rating) => rating.code}
                isItemEqualToValue={(item, value) => item.id === value.id}
              >
                <ComboboxInput
                  id={field.name}
                  ref={field.ref}
                  onBlur={field.onBlur}
                  aria-invalid={!!data && fieldState.invalid}
                  placeholder="Select an age rating"
                  className="w-full max-w-xs"
                  showClear
                />
                <ComboboxContent>
                  <ComboboxEmpty>No age ratings found.</ComboboxEmpty>
                  <ComboboxList>
                    {(rating: IAgeRating) => (
                      <ComboboxItem key={rating.id} value={rating}>
                        {rating.code}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </FormField>
          )}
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
          {isSubmitting ? "Submitting..." : "Submit"}
        </Button>
      </FieldSet>
    </form>
  );
}
