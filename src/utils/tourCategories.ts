export function hasTourCategory(category: string, expected: string): boolean {
  const normalizedExpected = expected.trim().toLocaleLowerCase("es-PE");

  return category
    .split("/")
    .map((value) => value.trim().toLocaleLowerCase("es-PE"))
    .includes(normalizedExpected);
}
