// The engine's kinds of grass, under the names this game shows (its texts are in Portuguese).
import { GRASS_PRESETS, GrassKind } from 'omega-game-engine';

const NAMES: Record<string, string> = { Meadow: 'Prado', Dry: 'Seca', Moss: 'Musgo', Rushes: 'Juncos', Autumn: 'Outono' };

export const GRASSES: GrassKind[] = GRASS_PRESETS.map((p) => ({ ...p, name: NAMES[p.name] ?? p.name }));
