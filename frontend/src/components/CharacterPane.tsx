import { useEffect, useState } from "react";
import { BigHead } from "@bigheads/core";
import type { CharacterState, EyesType, InteractionType } from "../lib/types";

const WINK_MS = 800;

interface Props {
  state: CharacterState | null;
  pendingInteraction: { id: number; type: InteractionType } | null;
}

const INTERACTION_TO_EYES: Record<InteractionType, EyesType> = {
  wink: "wink",
  heart: "heart",
  dizzy: "dizzy",
  twitch: "leftTwitch",
};

export function CharacterPane({ state, pendingInteraction }: Props) {
  const [transientEyes, setTransientEyes] = useState<EyesType | null>(null);

  useEffect(() => {
    if (!pendingInteraction) return;
    setTransientEyes(INTERACTION_TO_EYES[pendingInteraction.type]);
    const t = setTimeout(() => setTransientEyes(null), WINK_MS);
    return () => clearTimeout(t);
  }, [pendingInteraction]);

  if (!state) {
    return <div className="placeholder">Loading character…</div>;
  }

  const eyes = transientEyes ?? state.face.eyes;

  return (
    <div className="character-svg">
      <BigHead
        accessory={state.accessories.glasses}
        body={state.body}
        circleColor="blue"
        clothing={state.clothing.type}
        clothingColor={state.clothing.color}
        eyebrows={state.face.eyebrows}
        eyes={eyes}
        facialHair={state.accessories.facialHair}
        graphic={state.clothing.graphic}
        hair={state.hair.style}
        hairColor={state.hair.color}
        hat={state.accessories.hat}
        hatColor={state.accessories.hatColor}
        lashes={state.face.lashes}
        lipColor={state.face.lipColor}
        mask={state.face.mask}
        faceMask={state.face.faceMask}
        faceMaskColor={state.face.faceMaskColor}
        mouth={state.face.mouth}
        skinTone={state.face.skin}
      />
    </div>
  );
}
