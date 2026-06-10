import { NECKLACE_BIT_COUNT, type NodePosition, type Point2D } from '../types/spell';
import { getActiveNodeIndices } from './necklace';

/**
 * Coordinate generation for the 13-point circular encoding system.
 *
 * Points are equally spaced, starting at the top (12 o'clock) and
 * proceeding clockwise.
 */

/** Generates 13 equally spaced coordinates on a circle. */
export function generateCircleCoordinates(
  radius: number,
  centerX: number,
  centerY: number,
): Point2D[] {
  return Array.from({ length: NECKLACE_BIT_COUNT }, (_, index) => {
    // Start at top (-π/2) and go clockwise
    const angle = (2 * Math.PI * index) / NECKLACE_BIT_COUNT - Math.PI / 2;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });
}

/** Returns node positions with active/inactive state from a binary string. */
export function getNodePositions(
  radius: number,
  centerX: number,
  centerY: number,
  binaryString: string,
): NodePosition[] {
  const coordinates = generateCircleCoordinates(radius, centerX, centerY);
  const activeIndices = new Set(getActiveNodeIndices(binaryString));

  return coordinates.map((point, index) => ({
    ...point,
    index,
    active: activeIndices.has(index),
  }));
}

/** Converts a point pair to an SVG line path descriptor. */
export function pointsToLine(
  from: Point2D,
  to: Point2D,
): { x1: number; y1: number; x2: number; y2: number } {
  return { x1: from.x, y1: from.y, x2: to.x, y2: to.y };
}
