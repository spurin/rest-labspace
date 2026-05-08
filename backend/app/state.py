from .models import CharacterState


def default_state() -> CharacterState:
    return CharacterState()


_state: CharacterState = default_state()


def get_state() -> CharacterState:
    return _state


def set_state(new_state: CharacterState) -> CharacterState:
    global _state
    _state = new_state
    return _state


def reset_state() -> CharacterState:
    return set_state(default_state())


_interaction_counter: int = 0


def next_interaction_id() -> int:
    global _interaction_counter
    _interaction_counter += 1
    return _interaction_counter
