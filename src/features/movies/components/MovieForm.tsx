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
import { FieldLegend, FieldSet } from "@/components/ui/field";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";

import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { Controller, useForm, type Control } from "react-hook-form";
import type { SWRResponse } from "swr";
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
  movieLanguages: string[];
  movieGenres: string[];
  movieCountries: string[];
  posterUrl: string;
  trailerUrl: string;
}

type OptionsRequest<T> = Pick<
  SWRResponse<T>,
  "data" | "error" | "isLoading" | "isValidating" | "mutate"
>;

function optionFeedback<T>(label: string, request: OptionsRequest<T>) {
  if (!request.data && (request.isLoading || request.isValidating)) {
    return { description: `Loading ${label}…` };
  }
  if (!request.data && request.error) {
    return {
      description: `Couldn't load ${label}.`,
      renderNextToDesc: (
        <Button
          type="button"
          variant="text"
          onClick={() => void request.mutate()}
        >
          Retry
        </Button>
      ),
    };
  }
  return {};
}

function CountryLanguageField({
  control,
  name,
  label,
  request,
}: {
  control: Control<MovieForm>;
  name: "movieCountries" | "movieLanguages";
  label: "Countries" | "Languages";
  request: OptionsRequest<Record<string, { name: string; native: string }>>;
}) {
  const anchor = useComboboxAnchor();
  const entries = request.data;
  const codes = useMemo(() => {
    if (!entries) return [];
    return Object.keys(entries).sort((a, b) =>
      entries[a].name.localeCompare(entries[b].name, "en"),
    );
  }, [entries]);
  const plural = label.toLowerCase();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <FormField
          label={label}
          htmlFor={name}
          {...optionFeedback(plural, request)}
        >
          <Combobox
            multiple
            autoHighlight
            items={codes}
            value={field.value}
            onValueChange={field.onChange}
            disabled={!entries || field.disabled}
            itemToStringLabel={(code) => entries?.[code]?.name ?? code}
            filter={(code, query) => {
              const entry = entries?.[code];
              const search = query.trim().toLowerCase();
              return [code, entry?.name, entry?.native].some((text) =>
                text?.toLowerCase().includes(search),
              );
            }}
          >
            <ComboboxChips ref={anchor}>
              {field.value.map((code) => (
                <ComboboxChip key={code}>
                  {entries?.[code]?.name ?? code}
                </ComboboxChip>
              ))}
              <ComboboxChipsInput
                id={name}
                ref={field.ref}
                onBlur={field.onBlur}
                placeholder={`Select ${plural}`}
              />
            </ComboboxChips>
            <ComboboxContent anchor={anchor}>
              <ComboboxEmpty>No {plural} found.</ComboboxEmpty>
              <ComboboxList>
                {(code: string) => (
                  <ComboboxItem key={code} value={code}>
                    {entries?.[code]?.name ?? code}
                    <span className="typo-caption-s text-neutral-300">
                      {code}
                    </span>
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </FormField>
      )}
    />
  );
}

export function MovieForm() {
  const router = useRouter();
  const genreAnchor = useComboboxAnchor();
  const movieParams = useMovieParams();
  const countries = useGetCountries();
  const languages = useGetLanguages();
  const { data } = movieParams;
  const genres = data?.genres.map((genre) => genre.name) ?? [];
  const ageRatings = data?.ageRatings ?? [];

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    control,
    setError,
    clearErrors,
  } = useForm<MovieForm>({
    defaultValues: {
      title: "",
      description: "",
      movieGenres: [],
      ageRatingId: null,
      movieCountries: [],
      movieLanguages: [],
      posterUrl: "",
      trailerUrl: "",
    },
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
    <form
      onSubmit={handleSubmit(onSubmit)}
      aria-labelledby="movie-form-title"
      className="mx-auto flex w-full max-w-4xl flex-col gap-7 px-4 py-8 sm:gap-9 sm:px-8 sm:py-12"
    >
      <h1
        id="movie-form-title"
        className="font-manrope text-3xl font-bold sm:typo-display-s"
      >
        Add a movie
      </h1>

      <FieldSet className="min-w-0 gap-3">
        <FieldLegend className="mb-5 w-full border-b border-neutral-700 pb-2 typo-label-m text-primary-500">
          Movie details
        </FieldLegend>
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
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  className="min-h-28"
                  placeholder="Enter movie description"
                />
              </FormField>
            );
          }}
        />
      </FieldSet>

      <FieldSet className="grid min-w-0 items-start gap-x-6 gap-y-3 sm:grid-cols-2">
        <FieldLegend className="mb-5 w-full border-b border-neutral-700 pb-2 typo-label-m text-primary-500">
          Classification and origin
        </FieldLegend>
        <Controller
          control={control}
          name="movieGenres"
          rules={{ required: "Select at least one genre." }}
          render={({ field, fieldState }) => (
            <FormField
              label="Genres"
              htmlFor={field.name}
              {...optionFeedback("genres", movieParams)}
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
                <ComboboxChips ref={genreAnchor}>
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
              {...optionFeedback("age ratings", movieParams)}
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

        <CountryLanguageField
          control={control}
          name="movieCountries"
          label="Countries"
          request={countries}
        />
        <CountryLanguageField
          control={control}
          name="movieLanguages"
          label="Languages"
          request={languages}
        />
      </FieldSet>

      <FieldSet className="grid min-w-0 items-start gap-x-6 gap-y-3 sm:grid-cols-2">
        <FieldLegend className="mb-5 w-full border-b border-neutral-700 pb-2 typo-label-m text-primary-500">
          Media links
        </FieldLegend>
        <FormField label="Poster URL" htmlFor="posterUrl">
          <Input
            id="posterUrl"
            type="url"
            hSize="56"
            {...register("posterUrl")}
          />
        </FormField>
        <FormField label="Trailer URL" htmlFor="trailerUrl">
          <Input
            id="trailerUrl"
            type="url"
            hSize="56"
            {...register("trailerUrl")}
          />
        </FormField>
      </FieldSet>

      <div className="flex flex-col gap-3 border-t border-neutral-700 pt-5 sm:items-end">
        {errors.root?.server?.message && (
          <p role="alert" className="typo-label-s text-error-500">
            {errors.root.server.message}
          </p>
        )}

        <Button
          type="submit"
          size="xl-2"
          className="w-full sm:w-auto sm:min-w-40"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </Button>
      </div>
    </form>
  );
}
