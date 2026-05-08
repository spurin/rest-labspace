from typing import Literal

from pydantic import BaseModel, Field

# === Enums (every Big Heads option) ===

HairColor = Literal["blonde", "orange", "black", "white", "brown", "blue", "pink"]
HairStyle = Literal["none", "long", "bun", "short", "pixie", "balding", "buzz", "afro", "bob"]
SkinTone = Literal["light", "yellow", "brown", "dark", "red", "black"]
EyesType = Literal[
    "normal", "leftTwitch", "happy", "content", "squint", "simple", "dizzy", "wink", "heart"
]
Eyebrows = Literal["raised", "leftLowered", "serious", "angry", "concerned"]
Mouth = Literal["grin", "sad", "openSmile", "lips", "open", "serious", "tongue"]
LipColor = Literal["red", "purple", "pink", "turqoise", "green"]
GlassesType = Literal["none", "roundGlasses", "tinyGlasses", "shades"]
HatType = Literal["none", "beanie", "turban"]
HatColor = Literal["white", "blue", "black", "green", "red"]
FacialHair = Literal["none", "stubble", "mediumBeard"]
ClothingType = Literal["naked", "shirt", "dressShirt", "vneck", "tankTop", "dress"]
ClothingColor = Literal["white", "blue", "black", "green", "red"]
Graphic = Literal["none", "redwood", "gatsby", "vue", "react", "graphQL"]
Body = Literal["chest", "breasts"]
InteractionType = Literal["wink", "heart", "dizzy", "twitch"]


# === Sub-resources ===

class Hair(BaseModel):
    color: HairColor = "brown"
    style: HairStyle = "short"


class Face(BaseModel):
    skin: SkinTone = "light"
    eyes: EyesType = "normal"
    eyebrows: Eyebrows = "raised"
    mouth: Mouth = "grin"
    lipColor: LipColor = "red"
    lashes: bool = False
    mask: bool = False
    faceMask: bool = False
    faceMaskColor: ClothingColor = "white"


class Accessories(BaseModel):
    glasses: GlassesType = "none"
    hat: HatType = "none"
    hatColor: HatColor = "black"
    facialHair: FacialHair = "none"


class Clothing(BaseModel):
    type: ClothingType = "vneck"
    color: ClothingColor = "blue"
    graphic: Graphic = "none"


class LastInteraction(BaseModel):
    id: int
    type: InteractionType


class CharacterState(BaseModel):
    hair: Hair = Field(default_factory=Hair)
    face: Face = Field(default_factory=Face)
    accessories: Accessories = Field(default_factory=Accessories)
    clothing: Clothing = Field(default_factory=Clothing)
    body: Body = "chest"
    lastInteraction: LastInteraction | None = None


# === Patch / update bodies ===

class HairPatch(BaseModel):
    color: HairColor | None = None
    style: HairStyle | None = None


class FacePatch(BaseModel):
    skin: SkinTone | None = None
    eyes: EyesType | None = None
    eyebrows: Eyebrows | None = None
    mouth: Mouth | None = None
    lipColor: LipColor | None = None
    lashes: bool | None = None
    mask: bool | None = None
    faceMask: bool | None = None


class AccessoriesPatch(BaseModel):
    glasses: GlassesType | None = None
    hat: HatType | None = None
    hatColor: HatColor | None = None
    facialHair: FacialHair | None = None


class ClothingPatch(BaseModel):
    type: ClothingType | None = None
    color: ClothingColor | None = None
    graphic: Graphic | None = None


class CharacterPatch(BaseModel):
    hair: HairPatch | None = None
    face: FacePatch | None = None
    accessories: AccessoriesPatch | None = None
    clothing: ClothingPatch | None = None
    body: Body | None = None


class GlassesUpdate(BaseModel):
    value: GlassesType


class HatUpdate(BaseModel):
    value: HatType


class HatColorUpdate(BaseModel):
    value: HatColor


class FacialHairUpdate(BaseModel):
    value: FacialHair


class BodyUpdate(BaseModel):
    value: Body


class Interaction(BaseModel):
    type: InteractionType
