export const formatFtoC = (temperature: number) => {
  if (temperature) {
    return (temperature - 32) / 1.8;
  }
}
