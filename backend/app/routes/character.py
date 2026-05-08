from fastapi import APIRouter, Body

from ..models import (
    Accessories,
    AccessoriesPatch,
    BodyUpdate,
    CharacterPatch,
    CharacterState,
    Clothing,
    ClothingPatch,
    Face,
    FacePatch,
    FacialHairUpdate,
    GlassesUpdate,
    Hair,
    HatColorUpdate,
    HatUpdate,
    Interaction,
)
from ..state import get_state, next_interaction_id, reset_state, set_state

router = APIRouter(prefix="/api/character", tags=["character"])


# === Top level ===

@router.get("", response_model=CharacterState, summary="Read full character state")
def get_character() -> CharacterState:
    return get_state()


@router.patch(
    "",
    response_model=CharacterState,
    summary="Partial multi-field update across any nested resource",
)
def patch_character(
    patch: CharacterPatch = Body(
        ...,
        examples=[{
            "hair": {"color": "pink"},
            "accessories": {"glasses": "shades"},
            "face": {"mouth": "openSmile"},
            "clothing": {"color": "red"},
        }],
    ),
) -> CharacterState:
    current = get_state().model_dump()
    if patch.hair is not None:
        current["hair"] = {**current["hair"], **patch.hair.model_dump(exclude_none=True)}
    if patch.face is not None:
        current["face"] = {**current["face"], **patch.face.model_dump(exclude_none=True)}
    if patch.accessories is not None:
        current["accessories"] = {**current["accessories"], **patch.accessories.model_dump(exclude_none=True)}
    if patch.clothing is not None:
        current["clothing"] = {**current["clothing"], **patch.clothing.model_dump(exclude_none=True)}
    if patch.body is not None:
        current["body"] = patch.body
    return set_state(CharacterState(**current))


@router.delete("", response_model=CharacterState, summary="Reset character to defaults")
def delete_character() -> CharacterState:
    return reset_state()


# === Hair ===

@router.get("/hair", response_model=Hair, summary="Get hair sub-resource")
def get_hair() -> Hair:
    return get_state().hair


@router.put(
    "/hair",
    response_model=CharacterState,
    summary="Replace hair sub-resource (color + style)",
)
def put_hair(hair: Hair = Body(..., examples=[{"color": "blue", "style": "afro"}])) -> CharacterState:
    current = get_state().model_dump()
    current["hair"] = hair.model_dump()
    return set_state(CharacterState(**current))


# === Face ===

@router.get("/face", response_model=Face, summary="Get face sub-resource")
def get_face() -> Face:
    return get_state().face


@router.patch(
    "/face",
    response_model=CharacterState,
    summary="Partial face update (skin/eyes/eyebrows/mouth/lipColor/lashes/mask/faceMask)",
)
def patch_face(
    patch: FacePatch = Body(..., examples=[{"eyes": "happy", "mouth": "grin", "lashes": True}]),
) -> CharacterState:
    current = get_state().model_dump()
    current["face"] = {**current["face"], **patch.model_dump(exclude_none=True)}
    return set_state(CharacterState(**current))


def _set_face_bool(field: str, value: bool) -> CharacterState:
    current = get_state().model_dump()
    current["face"][field] = value
    return set_state(CharacterState(**current))


@router.put("/face/lashes", response_model=CharacterState, summary="Enable lashes")
def put_lashes() -> CharacterState:
    return _set_face_bool("lashes", True)


@router.delete("/face/lashes", response_model=CharacterState, summary="Disable lashes")
def delete_lashes() -> CharacterState:
    return _set_face_bool("lashes", False)


@router.put("/face/mask", response_model=CharacterState, summary="Add bandit mask")
def put_mask() -> CharacterState:
    return _set_face_bool("mask", True)


@router.delete("/face/mask", response_model=CharacterState, summary="Remove bandit mask")
def delete_mask() -> CharacterState:
    return _set_face_bool("mask", False)


@router.put("/face/faceMask", response_model=CharacterState, summary="Add medical face mask")
def put_face_mask() -> CharacterState:
    return _set_face_bool("faceMask", True)


@router.delete("/face/faceMask", response_model=CharacterState, summary="Remove medical face mask")
def delete_face_mask() -> CharacterState:
    return _set_face_bool("faceMask", False)


# === Accessories ===

@router.get("/accessories", response_model=Accessories, summary="Get accessories sub-resource")
def get_accessories() -> Accessories:
    return get_state().accessories


@router.patch(
    "/accessories",
    response_model=CharacterState,
    summary="Partial accessories update",
)
def patch_accessories(
    patch: AccessoriesPatch = Body(..., examples=[{"glasses": "shades", "hat": "beanie"}]),
) -> CharacterState:
    current = get_state().model_dump()
    current["accessories"] = {**current["accessories"], **patch.model_dump(exclude_none=True)}
    return set_state(CharacterState(**current))


def _set_accessory(field: str, value) -> CharacterState:
    current = get_state().model_dump()
    current["accessories"][field] = value
    return set_state(CharacterState(**current))


@router.put(
    "/accessories/glasses",
    response_model=CharacterState,
    summary="Set glasses (none | roundGlasses | tinyGlasses | shades)",
)
def put_glasses(body: GlassesUpdate = Body(..., examples=[{"value": "shades"}])) -> CharacterState:
    return _set_accessory("glasses", body.value)


@router.delete(
    "/accessories/glasses",
    response_model=CharacterState,
    summary="Remove glasses (set to 'none')",
)
def delete_glasses() -> CharacterState:
    return _set_accessory("glasses", "none")


@router.put(
    "/accessories/hat",
    response_model=CharacterState,
    summary="Set hat (none | beanie | turban)",
)
def put_hat(body: HatUpdate = Body(..., examples=[{"value": "beanie"}])) -> CharacterState:
    return _set_accessory("hat", body.value)


@router.delete(
    "/accessories/hat",
    response_model=CharacterState,
    summary="Remove hat (set to 'none')",
)
def delete_hat() -> CharacterState:
    return _set_accessory("hat", "none")


@router.put(
    "/accessories/hatColor",
    response_model=CharacterState,
    summary="Set hat colour (white | blue | black | green | red)",
)
def put_hat_color(body: HatColorUpdate = Body(..., examples=[{"value": "red"}])) -> CharacterState:
    return _set_accessory("hatColor", body.value)


@router.put(
    "/accessories/facialHair",
    response_model=CharacterState,
    summary="Set facial hair (none | stubble | mediumBeard)",
)
def put_facial_hair(body: FacialHairUpdate = Body(..., examples=[{"value": "mediumBeard"}])) -> CharacterState:
    return _set_accessory("facialHair", body.value)


@router.delete(
    "/accessories/facialHair",
    response_model=CharacterState,
    summary="Remove facial hair",
)
def delete_facial_hair() -> CharacterState:
    return _set_accessory("facialHair", "none")


# === Clothing ===

@router.get("/clothing", response_model=Clothing, summary="Get clothing sub-resource")
def get_clothing() -> Clothing:
    return get_state().clothing


@router.put(
    "/clothing",
    response_model=CharacterState,
    summary="Replace clothing sub-resource (type + color + graphic)",
)
def put_clothing(
    clothing: Clothing = Body(..., examples=[{"type": "tankTop", "color": "red", "graphic": "react"}]),
) -> CharacterState:
    current = get_state().model_dump()
    current["clothing"] = clothing.model_dump()
    return set_state(CharacterState(**current))


@router.patch(
    "/clothing",
    response_model=CharacterState,
    summary="Partial clothing update",
)
def patch_clothing(
    patch: ClothingPatch = Body(..., examples=[{"graphic": "react"}]),
) -> CharacterState:
    current = get_state().model_dump()
    current["clothing"] = {**current["clothing"], **patch.model_dump(exclude_none=True)}
    return set_state(CharacterState(**current))


# === Body ===

@router.put(
    "/body",
    response_model=CharacterState,
    summary="Set body type (chest | breasts)",
)
def put_body(body: BodyUpdate = Body(..., examples=[{"value": "breasts"}])) -> CharacterState:
    current = get_state().model_dump()
    current["body"] = body.value
    return set_state(CharacterState(**current))


# === Interactions ===

@router.post(
    "/interactions",
    response_model=CharacterState,
    summary="Trigger a transient eye animation (wink | heart | dizzy | twitch)",
)
def post_interaction(
    interaction: Interaction = Body(..., examples=[{"type": "wink"}]),
) -> CharacterState:
    current = get_state().model_dump()
    current["lastInteraction"] = {
        "id": next_interaction_id(),
        "type": interaction.type,
    }
    return set_state(CharacterState(**current))
