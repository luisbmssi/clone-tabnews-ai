import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test('a home retorna 200 e mostra "em construção"', async () => {
  const response = await fetch(baseUrl);
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch(/em construção/i);
});

test("um endereço que não existe retorna 404", async () => {
  const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

  expect(response.status).toBe(404);
});
