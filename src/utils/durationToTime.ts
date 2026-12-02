export const durationToTime = (durationMins: number) => {
  const hours = (durationMins - (durationMins % 60)) / 60;
  const minutes = durationMins % 60;
  return {
    hours,
    minutes,
  };
};
