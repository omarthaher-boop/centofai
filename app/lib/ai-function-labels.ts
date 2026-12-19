type AiFunctionOption = readonly [
  group: string,
  id: string,
  icon: string,
  deLabel: string,
  enLabel: string,
  ...details: string[],
];

export function aiFunctionLabels(
  ids: readonly string[],
  options: readonly AiFunctionOption[],
  language: "de" | "en",
) {
  const labelIndex = language === "de" ? 3 : 4;
  return ids
    .map((id) => options.find(([, optionId]) => optionId === id)?.[labelIndex])
    .filter((label): label is string => Boolean(label));
}
