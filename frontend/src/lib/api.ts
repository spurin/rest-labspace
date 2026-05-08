import { API_BASE } from "./curl";
import type {
  Body,
  CharacterPatch,
  Clothing,
  ClothingPatch,
  FacePatch,
  FacialHair,
  GlassesType,
  Hair,
  HatColor,
  HatType,
  InteractionType,
} from "./types";

export interface ApiCall {
  method: "GET" | "PUT" | "PATCH" | "POST" | "DELETE";
  path: string;
  body?: unknown;
}

export interface SendResult {
  status: number;
  body: unknown;
  ok: boolean;
}

async function send(call: ApiCall): Promise<SendResult> {
  const res = await fetch(`${API_BASE}${call.path}`, {
    method: call.method,
    headers: call.body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: call.body !== undefined ? JSON.stringify(call.body) : undefined,
  });
  const text = await res.text();
  let body: unknown = text;
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      // leave as text
    }
  }
  return { status: res.status, body, ok: res.ok };
}

export const api = {
  // Top level
  getCharacter: (): ApiCall => ({ method: "GET", path: "/api/character" }),
  patchCharacter: (patch: CharacterPatch): ApiCall => ({
    method: "PATCH",
    path: "/api/character",
    body: patch,
  }),
  resetCharacter: (): ApiCall => ({ method: "DELETE", path: "/api/character" }),

  // Hair
  getHair: (): ApiCall => ({ method: "GET", path: "/api/character/hair" }),
  putHair: (hair: Hair): ApiCall => ({ method: "PUT", path: "/api/character/hair", body: hair }),

  // Face
  getFace: (): ApiCall => ({ method: "GET", path: "/api/character/face" }),
  patchFace: (patch: FacePatch): ApiCall => ({ method: "PATCH", path: "/api/character/face", body: patch }),
  putLashes: (): ApiCall => ({ method: "PUT", path: "/api/character/face/lashes" }),
  deleteLashes: (): ApiCall => ({ method: "DELETE", path: "/api/character/face/lashes" }),
  putMask: (): ApiCall => ({ method: "PUT", path: "/api/character/face/mask" }),
  deleteMask: (): ApiCall => ({ method: "DELETE", path: "/api/character/face/mask" }),
  putFaceMask: (): ApiCall => ({ method: "PUT", path: "/api/character/face/faceMask" }),
  deleteFaceMask: (): ApiCall => ({ method: "DELETE", path: "/api/character/face/faceMask" }),

  // Accessories
  getAccessories: (): ApiCall => ({ method: "GET", path: "/api/character/accessories" }),
  putGlasses: (value: GlassesType): ApiCall => ({
    method: "PUT", path: "/api/character/accessories/glasses", body: { value },
  }),
  deleteGlasses: (): ApiCall => ({ method: "DELETE", path: "/api/character/accessories/glasses" }),
  putHat: (value: HatType): ApiCall => ({
    method: "PUT", path: "/api/character/accessories/hat", body: { value },
  }),
  deleteHat: (): ApiCall => ({ method: "DELETE", path: "/api/character/accessories/hat" }),
  putHatColor: (value: HatColor): ApiCall => ({
    method: "PUT", path: "/api/character/accessories/hatColor", body: { value },
  }),
  putFacialHair: (value: FacialHair): ApiCall => ({
    method: "PUT", path: "/api/character/accessories/facialHair", body: { value },
  }),
  deleteFacialHair: (): ApiCall => ({ method: "DELETE", path: "/api/character/accessories/facialHair" }),

  // Clothing
  getClothing: (): ApiCall => ({ method: "GET", path: "/api/character/clothing" }),
  putClothing: (clothing: Clothing): ApiCall => ({
    method: "PUT", path: "/api/character/clothing", body: clothing,
  }),
  patchClothing: (patch: ClothingPatch): ApiCall => ({
    method: "PATCH", path: "/api/character/clothing", body: patch,
  }),

  // Body
  putBody: (value: Body): ApiCall => ({
    method: "PUT", path: "/api/character/body", body: { value },
  }),

  // Interactions
  interaction: (type: InteractionType): ApiCall => ({
    method: "POST",
    path: "/api/character/interactions",
    body: { type },
  }),
};

export async function execute(call: ApiCall): Promise<SendResult> {
  return send(call);
}
