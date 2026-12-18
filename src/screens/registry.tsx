"use client";
import type { ComponentType } from "react";
import type { Snapshot } from "@/contract/contract";
import { S1, S2, S3, S4, S5, S6 } from "./entry";
import { S7, S8, S9 } from "./home";
import { S10, S16 } from "./record";
import { S11, S12, S13, S14, S15 } from "./capital";
import { S17 } from "./control";

export const SCREENS: Record<string, ComponentType<{ snap: Snapshot }>> = { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17 };
