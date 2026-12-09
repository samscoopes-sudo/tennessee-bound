import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setConcurrency(2);
// Chromium is preinstalled in this environment; render scripts pass the exact
// executable path explicitly, so no download is attempted.
