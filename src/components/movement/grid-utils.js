import { DIRECTION, exhaustiveGuard } from '../common/index.js';

/**
 * @param {import('../common/index').Coordinate} currentPosition
 * @param {import('../common/index').Direction} direction
 * @param {number} tileSize
 * @returns {import('../common/index').Coordinate}
 */
export function getTargetPositionFromGameObjectPositionAndDirection(currentPosition, direction, tileSize) {
  /** @type {import('../common/index').Coordinate} */
  const targetPosition = { ...currentPosition };
  switch (direction) {
    case DIRECTION.DOWN:
      targetPosition.y += tileSize;
      break;
    case DIRECTION.UP:
      targetPosition.y -= tileSize;
      break;
    case DIRECTION.LEFT:
      targetPosition.x -= tileSize;
      break;
    case DIRECTION.RIGHT:
      targetPosition.x += tileSize;
      break;
    case DIRECTION.UP_LEFT:
      targetPosition.y -= tileSize;
      targetPosition.x -= tileSize;
      break;
    case DIRECTION.UP_RIGHT:
      targetPosition.y -= tileSize;
      targetPosition.x += tileSize;
      break;
    case DIRECTION.DOWN_LEFT:
      targetPosition.y += tileSize;
      targetPosition.x -= tileSize;
      break;
    case DIRECTION.DOWN_RIGHT:
      targetPosition.y += tileSize;
      targetPosition.x += tileSize;
      break;
    default:
      exhaustiveGuard(direction);
  }
  return targetPosition;
}

/**
 * Menerjemahkan arah (termasuk 8 arah diagonal) menjadi salah satu dari 4 arah
 * dasar (LEFT/RIGHT/UP/DOWN) yang punya animasi/frame-nya sendiri.
 * Dipakai oleh GridMovementAnimationComponent karena sprite/animation config
 * cuma menyediakan 4 arah, bukan 8.
 *
 * Prioritas: horizontal (LEFT/RIGHT) menang dibanding vertical, mengikuti
 * konvensi umum di kebanyakan game 2D top-down.
 *
 * @param {import('../common/index').Direction} direction
 * @returns {'LEFT' | 'RIGHT' | 'UP' | 'DOWN'}
 */
export function getAnimationDirection(direction) {
  switch (direction) {
    case DIRECTION.UP_LEFT:
    case DIRECTION.DOWN_LEFT:
      return DIRECTION.LEFT;
    case DIRECTION.UP_RIGHT:
    case DIRECTION.DOWN_RIGHT:
      return DIRECTION.RIGHT;
    case DIRECTION.LEFT:
    case DIRECTION.RIGHT:
    case DIRECTION.UP:
    case DIRECTION.DOWN:
      return direction;
    default:
      return exhaustiveGuard(direction);
  }
}

