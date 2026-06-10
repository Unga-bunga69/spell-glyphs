import { NECKLACE_BIT_COUNT } from '../types/spell';

/**
 * Necklace utility functions for 13-bit binary circular encoding.
 *
 * A binary necklace treats rotations as equivalent: "1010" and "0101"
 * (on fewer bits) represent the same pattern. Canonical form is the
 * lexicographically smallest rotation.
 */

/** Validates that a string is exactly 13 characters of '0' or '1'. */
export function validateBinaryString(value: string): boolean {
  return (
    typeof value === 'string' &&
    value.length === NECKLACE_BIT_COUNT &&
    /^[01]+$/.test(value)
  );
}

/** Returns indices where the bit value is '1'. */
export function getActiveNodeIndices(binaryString: string): number[] {
  if (!validateBinaryString(binaryString)) {
    return [];
  }
  return [...binaryString]
    .map((bit, index) => (bit === '1' ? index : -1))
    .filter((index) => index >= 0);
}

/**
 * Rotates a necklace left by `steps` positions.
 * Negative steps rotate right.
 */
export function rotateNecklace(binaryString: string, steps: number): string {
  if (!validateBinaryString(binaryString)) {
    return binaryString;
  }
  const normalized =
    ((steps % NECKLACE_BIT_COUNT) + NECKLACE_BIT_COUNT) % NECKLACE_BIT_COUNT;
  return (
    binaryString.slice(normalized) + binaryString.slice(0, normalized)
  );
}

/** Returns all 13 rotations of a necklace. */
export function getAllRotations(binaryString: string): string[] {
  if (!validateBinaryString(binaryString)) {
    return [];
  }
  return Array.from({ length: NECKLACE_BIT_COUNT }, (_, i) =>
    rotateNecklace(binaryString, i),
  );
}

/**
 * Canonical (normalized) form: lexicographically smallest rotation.
 * Used for necklace uniqueness comparisons.
 */
export function canonicalNecklace(binaryString: string): string {
  if (!validateBinaryString(binaryString)) {
    return binaryString;
  }
  const rotations = getAllRotations(binaryString);
  return rotations.reduce((min, current) =>
    current < min ? current : min,
  );
}

/**
 * Checks whether a pattern is unique among existing patterns,
 * accounting for rotational equivalence.
 */
export function isUniqueNecklace(
  binaryString: string,
  existingPatterns: string[],
): boolean {
  if (!validateBinaryString(binaryString)) {
    return false;
  }
  const canonical = canonicalNecklace(binaryString);
  return !existingPatterns.some(
    (existing) =>
      validateBinaryString(existing) &&
      canonicalNecklace(existing) === canonical,
  );
}

/**
 * Returns ordered pairs of active node indices for line drawing.
 * Connects active points in circular order around the necklace.
 */
export function getActiveConnectionPairs(
  binaryString: string,
): [number, number][] {
  const active = getActiveNodeIndices(binaryString);
  if (active.length < 2) {
    return [];
  }

  const pairs: [number, number][] = [];
  for (let i = 0; i < active.length; i++) {
    const current = active[i];
    const next = active[(i + 1) % active.length];
    pairs.push([current, next]);
  }
  return pairs;
}

/** Toggles a single bit at the given index. */
export function toggleBit(binaryString: string, index: number): string {
  if (!validateBinaryString(binaryString) || index < 0 || index >= NECKLACE_BIT_COUNT) {
    return binaryString;
  }
  const chars = [...binaryString];
  chars[index] = chars[index] === '1' ? '0' : '1';
  return chars.join('');
}

/** Creates an empty (all-zero) 13-bit necklace. */
export function emptyNecklace(): string {
  return '0'.repeat(NECKLACE_BIT_COUNT);
}
