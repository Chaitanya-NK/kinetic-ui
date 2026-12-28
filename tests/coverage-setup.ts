import MCR from "monocart-coverage-reports";
import { coverageOptions } from "./coverage-options";

export default async function setup() {
  if (process.env.COVERAGE !== "1") return;
  await MCR(coverageOptions).cleanCache();
}
