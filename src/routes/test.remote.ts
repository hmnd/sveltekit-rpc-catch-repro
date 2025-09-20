import { query } from "$app/server";
export const testQuery = query("unchecked", async () => {
  return { hi: "test" };
});
