import MCR from "monocart-coverage-reports";
import { coverageOptions } from "./coverage-options";

export default async function teardown() {
  if (process.env.COVERAGE !== "1") return;
  await MCR(coverageOptions).generate();
}
