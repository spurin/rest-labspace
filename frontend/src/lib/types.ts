export type HairColor = "blonde" | "orange" | "black" | "white" | "brown" | "blue" | "pink";
export type HairStyle = "none" | "long" | "bun" | "short" | "pixie" | "balding" | "buzz" | "afro" | "bob";
export type SkinTone = "light" | "yellow" | "brown" | "dark" | "red" | "black";
export type EyesType =
  | "normal" | "leftTwitch" | "happy" | "content" | "squint" | "simple" | "dizzy" | "wink" | "heart";
export type Eyebrows = "raised" | "leftLowered" | "serious" | "angry" | "concerned";
export type Mouth = "grin" | "sad" | "openSmile" | "lips" | "open" | "serious" | "tongue";
export type LipColor = "red" | "purple" | "pink" | "turqoise" | "green";
export type GlassesType = "none" | "roundGlasses" | "tinyGlasses" | "shades";
export type HatType = "none" | "beanie" | "turban";
export type HatColor = "white" | "blue" | "black" | "green" | "red";
export type FacialHair = "none" | "stubble" | "mediumBeard";
export type ClothingType = "naked" | "shirt" | "dressShirt" | "vneck" | "tankTop" | "dress";
export type ClothingColor = "white" | "blue" | "black" | "green" | "red";
export type Graphic = "none" | "redwood" | "gatsby" | "vue" | "react" | "graphQL";
export type Body = "chest" | "breasts";
export type InteractionType = "wink" | "heart" | "dizzy" | "twitch";

export const HAIR_COLORS: HairColor[] = ["blonde", "orange", "black", "white", "brown", "blue", "pink"];
export const HAIR_STYLES: HairStyle[] = ["none", "long", "bun", "short", "pixie", "balding", "buzz", "afro", "bob"];
export const SKIN_TONES: SkinTone[] = ["light", "yellow", "brown", "dark", "red", "black"];
export const EYES_TYPES: EyesType[] = ["normal", "leftTwitch", "happy", "content", "squint", "simple", "dizzy", "wink", "heart"];
export const EYEBROWS: Eyebrows[] = ["raised", "leftLowered", "serious", "angry", "concerned"];
export const MOUTHS: Mouth[] = ["grin", "sad", "openSmile", "lips", "open", "serious", "tongue"];
export const LIP_COLORS: LipColor[] = ["red", "purple", "pink", "turqoise", "green"];
export const GLASSES_TYPES: GlassesType[] = ["none", "roundGlasses", "tinyGlasses", "shades"];
export const HAT_TYPES: HatType[] = ["none", "beanie", "turban"];
export const HAT_COLORS: HatColor[] = ["white", "blue", "black", "green", "red"];
export const FACIAL_HAIRS: FacialHair[] = ["none", "stubble", "mediumBeard"];
export const CLOTHING_TYPES: ClothingType[] = ["naked", "shirt", "dressShirt", "vneck", "tankTop", "dress"];
export const CLOTHING_COLORS: ClothingColor[] = ["white", "blue", "black", "green", "red"];
export const GRAPHICS: Graphic[] = ["none", "redwood", "gatsby", "vue", "react", "graphQL"];
export const BODIES: Body[] = ["chest", "breasts"];
export const INTERACTIONS: InteractionType[] = ["wink", "heart", "dizzy", "twitch"];

export interface Hair {
  color: HairColor;
  style: HairStyle;
}
export interface Face {
  skin: SkinTone;
  eyes: EyesType;
  eyebrows: Eyebrows;
  mouth: Mouth;
  lipColor: LipColor;
  lashes: boolean;
  mask: boolean;
  faceMask: boolean;
  faceMaskColor: ClothingColor;
}
export interface Accessories {
  glasses: GlassesType;
  hat: HatType;
  hatColor: HatColor;
  facialHair: FacialHair;
}
export interface Clothing {
  type: ClothingType;
  color: ClothingColor;
  graphic: Graphic;
}
export interface LastInteraction {
  id: number;
  type: InteractionType;
}

export interface CharacterState {
  hair: Hair;
  face: Face;
  accessories: Accessories;
  clothing: Clothing;
  body: Body;
  lastInteraction: LastInteraction | null;
}

export interface HairPatch { color?: HairColor; style?: HairStyle; }
export interface FacePatch {
  skin?: SkinTone; eyes?: EyesType; eyebrows?: Eyebrows; mouth?: Mouth;
  lipColor?: LipColor; lashes?: boolean; mask?: boolean; faceMask?: boolean;
  faceMaskColor?: ClothingColor;
}
export interface AccessoriesPatch {
  glasses?: GlassesType; hat?: HatType; hatColor?: HatColor; facialHair?: FacialHair;
}
export interface ClothingPatch { type?: ClothingType; color?: ClothingColor; graphic?: Graphic; }
export interface CharacterPatch {
  hair?: HairPatch; face?: FacePatch; accessories?: AccessoriesPatch;
  clothing?: ClothingPatch; body?: Body;
}
