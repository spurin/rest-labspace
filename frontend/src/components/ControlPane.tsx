import { useState } from "react";
import { api } from "../lib/api";
import type { ApiCall } from "../lib/api";
import {
  BODIES,
  Body,
  CLOTHING_COLORS,
  CLOTHING_TYPES,
  CharacterPatch,
  CharacterState,
  ClothingColor,
  ClothingType,
  EYEBROWS,
  EYES_TYPES,
  Eyebrows,
  EyesType,
  FACIAL_HAIRS,
  FacialHair,
  GLASSES_TYPES,
  GRAPHICS,
  GlassesType,
  Graphic,
  HAIR_COLORS,
  HAIR_STYLES,
  HAT_COLORS,
  HAT_TYPES,
  HairColor,
  HairStyle,
  HatColor,
  HatType,
  INTERACTIONS,
  InteractionType,
  LIP_COLORS,
  LipColor,
  MOUTHS,
  Mouth,
  SKIN_TONES,
  SkinTone,
} from "../lib/types";

// Each preset specifies every field so partial-PATCH semantics don't carry
// over leftover state from a previous preset (e.g. faceMask staying on).
const MULTI_PATCH_PRESETS: { name: string; emoji: string; patch: CharacterPatch }[] = [
  {
    name: "Pop star",
    emoji: "🎤",
    patch: {
      hair: { color: "pink", style: "long" },
      face: {
        skin: "light", eyes: "heart", eyebrows: "raised", mouth: "openSmile",
        lipColor: "pink", lashes: true, mask: false, faceMask: false, faceMaskColor: "white",
      },
      accessories: { glasses: "none", hat: "none", hatColor: "black", facialHair: "none" },
      clothing: { type: "dress", color: "red", graphic: "none" },
      body: "chest",
    },
  },
  {
    name: "Hipster",
    emoji: "🧔",
    patch: {
      hair: { color: "brown", style: "short" },
      face: {
        skin: "light", eyes: "squint", eyebrows: "serious", mouth: "lips",
        lipColor: "red", lashes: false, mask: false, faceMask: false, faceMaskColor: "white",
      },
      accessories: { glasses: "roundGlasses", hat: "beanie", hatColor: "black", facialHair: "mediumBeard" },
      clothing: { type: "vneck", color: "blue", graphic: "none" },
      body: "chest",
    },
  },
  {
    name: "Surfer",
    emoji: "🏄",
    patch: {
      hair: { color: "blonde", style: "long" },
      face: {
        skin: "yellow", eyes: "happy", eyebrows: "raised", mouth: "grin",
        lipColor: "red", lashes: false, mask: false, faceMask: false, faceMaskColor: "white",
      },
      accessories: { glasses: "shades", hat: "none", hatColor: "black", facialHair: "stubble" },
      clothing: { type: "tankTop", color: "white", graphic: "react" },
      body: "chest",
    },
  },
  {
    name: "Goth",
    emoji: "🦇",
    patch: {
      hair: { color: "black", style: "long" },
      face: {
        skin: "light", eyes: "simple", eyebrows: "angry", mouth: "serious",
        lipColor: "purple", lashes: false, mask: false, faceMask: false, faceMaskColor: "black",
      },
      accessories: { glasses: "tinyGlasses", hat: "none", hatColor: "black", facialHair: "none" },
      clothing: { type: "shirt", color: "black", graphic: "none" },
      body: "chest",
    },
  },
  {
    name: "Pirate",
    emoji: "🏴‍☠️",
    patch: {
      hair: { color: "black", style: "balding" },
      face: {
        skin: "light", eyes: "dizzy", eyebrows: "leftLowered", mouth: "open",
        lipColor: "red", lashes: false, mask: false, faceMask: false, faceMaskColor: "white",
      },
      accessories: { glasses: "none", hat: "turban", hatColor: "red", facialHair: "mediumBeard" },
      clothing: { type: "shirt", color: "white", graphic: "none" },
      body: "chest",
    },
  },
  {
    name: "Doctor",
    emoji: "🩺",
    patch: {
      hair: { color: "white", style: "short" },
      face: {
        skin: "light", eyes: "content", eyebrows: "raised", mouth: "lips",
        lipColor: "red", lashes: false, mask: false, faceMask: true, faceMaskColor: "blue",
      },
      accessories: { glasses: "roundGlasses", hat: "none", hatColor: "black", facialHair: "none" },
      clothing: { type: "dressShirt", color: "white", graphic: "none" },
      body: "chest",
    },
  },
  {
    name: "Bandit",
    emoji: "🦹",
    patch: {
      hair: { color: "black", style: "buzz" },
      face: {
        skin: "light", eyes: "leftTwitch", eyebrows: "angry", mouth: "open",
        lipColor: "red", lashes: false, mask: true, faceMask: false, faceMaskColor: "white",
      },
      accessories: { glasses: "none", hat: "beanie", hatColor: "black", facialHair: "stubble" },
      clothing: { type: "shirt", color: "black", graphic: "none" },
      body: "chest",
    },
  },
  {
    name: "Yoga vibes",
    emoji: "🧘",
    patch: {
      hair: { color: "brown", style: "bun" },
      face: {
        skin: "light", eyes: "content", eyebrows: "raised", mouth: "lips",
        lipColor: "red", lashes: true, mask: false, faceMask: false, faceMaskColor: "white",
      },
      accessories: { glasses: "none", hat: "none", hatColor: "black", facialHair: "none" },
      clothing: { type: "tankTop", color: "green", graphic: "none" },
      body: "chest",
    },
  },
];

interface Props {
  state: CharacterState | null;
  onSend: (call: ApiCall) => Promise<void>;
  onPreview: (call: ApiCall) => void;
  error: string | null;
}

interface SelectProps<T extends string> {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
  current?: T | string;
}
function Select<T extends string>({ label, value, options, onChange, current }: SelectProps<T>) {
  return (
    <>
      <label>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {current !== undefined && <span className="now">now: {String(current)}</span>}
    </>
  );
}

export function ControlPane({ state, onSend, onPreview, error }: Props) {
  // Hair
  const [hairColor, setHairColor] = useState<HairColor>("pink");
  const [hairStyle, setHairStyle] = useState<HairStyle>("afro");
  // Face
  const [skin, setSkin] = useState<SkinTone>("light");
  const [eyes, setEyes] = useState<EyesType>("happy");
  const [eyebrows, setEyebrows] = useState<Eyebrows>("raised");
  const [mouth, setMouth] = useState<Mouth>("openSmile");
  const [lipColor, setLipColor] = useState<LipColor>("red");
  const [faceMaskColor, setFaceMaskColor] = useState<ClothingColor>("white");
  // Accessories
  const [glassesValue, setGlassesValue] = useState<GlassesType>("shades");
  const [hatValue, setHatValue] = useState<HatType>("beanie");
  const [hatColorValue, setHatColorValue] = useState<HatColor>("red");
  const [facialHairValue, setFacialHairValue] = useState<FacialHair>("mediumBeard");
  // Clothing
  const [clothingType, setClothingType] = useState<ClothingType>("tankTop");
  const [clothingColor, setClothingColor] = useState<ClothingColor>("red");
  const [graphic, setGraphic] = useState<Graphic>("react");
  // Body
  const [body, setBody] = useState<Body>("chest");
  // Interactions
  const [interaction, setInteraction] = useState<InteractionType>("wink");

  const fLashes = state?.face.lashes ?? false;
  const fMask = state?.face.mask ?? false;
  const fFaceMask = state?.face.faceMask ?? false;

  return (
    <div className="controls">
      {/* === Read state === */}
      <div className="section">
        <h3>Read state (GET)</h3>
        <div className="row">
          <button onMouseEnter={() => onPreview(api.getCharacter())} onClick={() => onSend(api.getCharacter())}>
            <span className="method GET">GET</span> /character
          </button>
          <button onMouseEnter={() => onPreview(api.getHair())} onClick={() => onSend(api.getHair())}>
            <span className="method GET">GET</span> /hair
          </button>
          <button onMouseEnter={() => onPreview(api.getFace())} onClick={() => onSend(api.getFace())}>
            <span className="method GET">GET</span> /face
          </button>
          <button onMouseEnter={() => onPreview(api.getAccessories())} onClick={() => onSend(api.getAccessories())}>
            <span className="method GET">GET</span> /accessories
          </button>
          <button onMouseEnter={() => onPreview(api.getClothing())} onClick={() => onSend(api.getClothing())}>
            <span className="method GET">GET</span> /clothing
          </button>
        </div>
      </div>

      {/* === Hair === */}
      <div className="section">
        <h3>Hair (PUT replaces both fields)</h3>
        <div className="row">
          <Select label="color" value={hairColor} options={HAIR_COLORS} current={state?.hair.color} onChange={(v) => { setHairColor(v); onPreview(api.putHair({ color: v, style: hairStyle })); }} />
          <Select label="style" value={hairStyle} options={HAIR_STYLES} current={state?.hair.style} onChange={(v) => { setHairStyle(v); onPreview(api.putHair({ color: hairColor, style: v })); }} />
        </div>
        <div className="row">
          <button onMouseEnter={() => onPreview(api.putHair({ color: hairColor, style: hairStyle }))} onClick={() => onSend(api.putHair({ color: hairColor, style: hairStyle }))}>
            <span className="method PUT">PUT</span> /hair
          </button>
        </div>
      </div>

      {/* === Face === */}
      <div className="section">
        <h3>Face (PATCH partial fields)</h3>
        <div className="row">
          <Select label="skin" value={skin} options={SKIN_TONES} current={state?.face.skin} onChange={(v) => { setSkin(v); onPreview(api.patchFace({ skin: v })); }} />
          <Select label="eyes" value={eyes} options={EYES_TYPES} current={state?.face.eyes} onChange={(v) => { setEyes(v); onPreview(api.patchFace({ eyes: v })); }} />
          <Select label="eyebrows" value={eyebrows} options={EYEBROWS} current={state?.face.eyebrows} onChange={(v) => { setEyebrows(v); onPreview(api.patchFace({ eyebrows: v })); }} />
        </div>
        <div className="row">
          <Select label="mouth" value={mouth} options={MOUTHS} current={state?.face.mouth} onChange={(v) => { setMouth(v); onPreview(api.patchFace({ mouth: v })); }} />
          <Select label="lipColor" value={lipColor} options={LIP_COLORS} current={state?.face.lipColor} onChange={(v) => { setLipColor(v); onPreview(api.patchFace({ lipColor: v })); }} />
        </div>
        <div className="row">
          <Select label="faceMaskColor" value={faceMaskColor} options={CLOTHING_COLORS} current={state?.face.faceMaskColor} onChange={(v) => { setFaceMaskColor(v); onPreview(api.patchFace({ faceMaskColor: v })); }} />
        </div>
        <div className="row">
          <button
            onMouseEnter={() => onPreview(api.patchFace({ skin, eyes, eyebrows, mouth, lipColor, faceMaskColor }))}
            onClick={() => onSend(api.patchFace({ skin, eyes, eyebrows, mouth, lipColor, faceMaskColor }))}
          >
            <span className="method PATCH">PATCH</span> /face
          </button>
        </div>
      </div>

      {/* === Booleans on face === */}
      <div className="section">
        <h3>Boolean toggles on /face (PUT to enable, DELETE to disable)</h3>
        {([
          ["lashes", fLashes, api.putLashes(), api.deleteLashes()],
          ["mask", fMask, api.putMask(), api.deleteMask()],
          ["faceMask", fFaceMask, api.putFaceMask(), api.deleteFaceMask()],
        ] as const).map(([id, on, putCall, delCall]) => (
          <div className="row" key={id}>
            <label style={{ minWidth: 80 }}>{id}</label>
            <button onMouseEnter={() => onPreview(putCall)} onClick={() => onSend(putCall)} disabled={on}>
              <span className="method PUT">PUT</span> on
            </button>
            <button onMouseEnter={() => onPreview(delCall)} onClick={() => onSend(delCall)} disabled={!on}>
              <span className="method DELETE">DELETE</span> off
            </button>
            <span style={{ fontSize: 11, color: on ? "var(--accent-2)" : "var(--muted)" }}>
              {on ? "enabled" : "disabled"}
            </span>
          </div>
        ))}
      </div>

      {/* === Accessories (enum-valued) === */}
      <div className="section">
        <h3>Accessories - enum (PUT sets value, DELETE → "none")</h3>
        <div className="row">
          <Select label="glasses" value={glassesValue} options={GLASSES_TYPES} current={state?.accessories.glasses} onChange={(v) => { setGlassesValue(v); onPreview(api.putGlasses(v)); }} />
          <button onMouseEnter={() => onPreview(api.putGlasses(glassesValue))} onClick={() => onSend(api.putGlasses(glassesValue))}>
            <span className="method PUT">PUT</span> glasses
          </button>
          <button onMouseEnter={() => onPreview(api.deleteGlasses())} onClick={() => onSend(api.deleteGlasses())} disabled={state?.accessories.glasses === "none"}>
            <span className="method DELETE">DELETE</span>
          </button>
        </div>
        <div className="row">
          <Select label="hat" value={hatValue} options={HAT_TYPES} current={state?.accessories.hat} onChange={(v) => { setHatValue(v); onPreview(api.putHat(v)); }} />
          <button onMouseEnter={() => onPreview(api.putHat(hatValue))} onClick={() => onSend(api.putHat(hatValue))}>
            <span className="method PUT">PUT</span> hat
          </button>
          <button onMouseEnter={() => onPreview(api.deleteHat())} onClick={() => onSend(api.deleteHat())} disabled={state?.accessories.hat === "none"}>
            <span className="method DELETE">DELETE</span>
          </button>
        </div>
        <div className="row">
          <Select label="hatColor" value={hatColorValue} options={HAT_COLORS} current={state?.accessories.hatColor} onChange={(v) => { setHatColorValue(v); onPreview(api.putHatColor(v)); }} />
          <button onMouseEnter={() => onPreview(api.putHatColor(hatColorValue))} onClick={() => onSend(api.putHatColor(hatColorValue))}>
            <span className="method PUT">PUT</span> hatColor
          </button>
        </div>
        <div className="row">
          <Select label="facialHair" value={facialHairValue} options={FACIAL_HAIRS} current={state?.accessories.facialHair} onChange={(v) => { setFacialHairValue(v); onPreview(api.putFacialHair(v)); }} />
          <button onMouseEnter={() => onPreview(api.putFacialHair(facialHairValue))} onClick={() => onSend(api.putFacialHair(facialHairValue))}>
            <span className="method PUT">PUT</span> facialHair
          </button>
          <button onMouseEnter={() => onPreview(api.deleteFacialHair())} onClick={() => onSend(api.deleteFacialHair())} disabled={state?.accessories.facialHair === "none"}>
            <span className="method DELETE">DELETE</span>
          </button>
        </div>
      </div>

      {/* === Clothing === */}
      <div className="section">
        <h3>Clothing (PUT replaces, PATCH partial)</h3>
        <div className="row">
          <Select label="type" value={clothingType} options={CLOTHING_TYPES} current={state?.clothing.type} onChange={(v) => { setClothingType(v); onPreview(api.patchClothing({ type: v })); }} />
          <Select label="color" value={clothingColor} options={CLOTHING_COLORS} current={state?.clothing.color} onChange={(v) => { setClothingColor(v); onPreview(api.patchClothing({ color: v })); }} />
        </div>
        <div className="row">
          <Select label="graphic" value={graphic} options={GRAPHICS} current={state?.clothing.graphic} onChange={(v) => { setGraphic(v); onPreview(api.patchClothing({ graphic: v })); }} />
        </div>
        <div className="row">
          <button onMouseEnter={() => onPreview(api.putClothing({ type: clothingType, color: clothingColor, graphic }))} onClick={() => onSend(api.putClothing({ type: clothingType, color: clothingColor, graphic }))}>
            <span className="method PUT">PUT</span> /clothing
          </button>
          <button onMouseEnter={() => onPreview(api.patchClothing({ type: clothingType, color: clothingColor, graphic }))} onClick={() => onSend(api.patchClothing({ type: clothingType, color: clothingColor, graphic }))}>
            <span className="method PATCH">PATCH</span> /clothing
          </button>
        </div>
      </div>

      {/* === Body === */}
      <div className="section">
        <h3>Body (PUT)</h3>
        <div className="row">
          <Select label="body" value={body} options={BODIES} current={state?.body} onChange={(v) => { setBody(v); onPreview(api.putBody(v)); }} />
          <button onMouseEnter={() => onPreview(api.putBody(body))} onClick={() => onSend(api.putBody(body))}>
            <span className="method PUT">PUT</span> /body
          </button>
        </div>
      </div>

      {/* === Interactions === */}
      <div className="section">
        <h3>Interactions (POST one-shot eye animation)</h3>
        <div className="row">
          <Select label="type" value={interaction} options={INTERACTIONS} onChange={(v) => { setInteraction(v); onPreview(api.interaction(v)); }} />
          <button onMouseEnter={() => onPreview(api.interaction(interaction))} onClick={() => onSend(api.interaction(interaction))}>
            <span className="method POST">POST</span> /interactions
          </button>
        </div>
      </div>

      {/* === Multi-field PATCH presets === */}
      <div className="section">
        <h3>Multi-field PATCH presets - change many things at once</h3>
        <div className="row">
          {MULTI_PATCH_PRESETS.map((p) => (
            <button
              key={p.name}
              className="preset"
              onMouseEnter={() => onPreview(api.patchCharacter(p.patch))}
              onClick={() => onSend(api.patchCharacter(p.patch))}
              title={`PATCH /character (${Object.keys(p.patch).length} sub-resources)`}
            >
              <span className="method PATCH">PATCH</span>
              <span style={{ marginLeft: 6 }}>{p.emoji} {p.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* === Reset === */}
      <div className="section">
        <h3>Reset</h3>
        <div className="row">
          <button onMouseEnter={() => onPreview(api.resetCharacter())} onClick={() => onSend(api.resetCharacter())}>
            <span className="method DELETE">DELETE</span> /character
          </button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}
    </div>
  );
}
