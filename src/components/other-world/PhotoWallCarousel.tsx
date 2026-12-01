import { memo, useMemo, type RefObject } from 'react';
import { PHOTO_WALL_CONFIG } from '../../config/hobbies';
import { computePhotoWallGrid } from '../../utils/otherWorldTimeline';

interface PhotoWallCarouselProps {
  viewportWidth: number;
  viewportHeight: number;
  wallRef?: RefObject<HTMLDivElement | null>;
  staticMode?: boolean;
}

/**
 * Full-screen moving photo wall carousel filled with 100x100 solid monochrome grey
 * iOS-squircle placeholder tiles across alternating smooth horizontal marquee rows.
 */
export const PhotoWallCarousel = memo(function PhotoWallCarousel({
  viewportWidth,
  viewportHeight,
  wallRef,
  staticMode = false,
}: PhotoWallCarouselProps) {
  const grid = useMemo(
    () =>
      computePhotoWallGrid(
        viewportWidth,
        viewportHeight,
        PHOTO_WALL_CONFIG.tileSizePx,
        PHOTO_WALL_CONFIG.gapPx,
      ),
    [viewportWidth, viewportHeight],
  );

  const rowIndices = useMemo(
    () => Array.from({ length: grid.rows }, (_, idx) => idx),
    [grid.rows],
  );

  const tileIndices = useMemo(
    () => Array.from({ length: grid.colsPerLoop * 2 }, (_, idx) => idx),
    [grid.colsPerLoop],
  );

  return (
    <div
      ref={wallRef}
      data-testid="other-world-photo-wall"
      data-row-count={String(grid.rows)}
      data-cols-per-loop={String(grid.colsPerLoop)}
      data-visible-tile-count={String(grid.visibleTileCount)}
      aria-label="Full-screen moving photo wall"
      style={
        staticMode
          ? undefined
          : {
              opacity: 0,
              visibility: 'hidden',
              transform: 'scale(0.92)',
            }
      }
      className="absolute -inset-[10%] bg-[#FCFCFB] overflow-hidden flex flex-col items-stretch justify-center select-none pointer-events-none will-change-[transform,opacity]"
    >
      <div
        className="flex flex-col shrink-0"
        style={{ rowGap: `${grid.gapPx}px` }}
      >
        {rowIndices.map((rowIndex) => {
          const isLeft = rowIndex % 2 === 0;
          const durationSec =
            PHOTO_WALL_CONFIG.rowDurationsSec[
              rowIndex % PHOTO_WALL_CONFIG.rowDurationsSec.length
            ];
          const delaySec = -((rowIndex * 6.3) % durationSec);

          return (
            <div
              key={rowIndex}
              data-testid="photo-wall-row"
              className="w-full shrink-0 overflow-hidden"
            >
              <div
                className={[
                  'flex w-max',
                  staticMode
                    ? ''
                    : isLeft
                      ? 'photo-wall-track-left'
                      : 'photo-wall-track-right',
                ].join(' ')}
                style={
                  staticMode
                    ? {
                        transform: `translate3d(${-(rowIndex % 2) * 48}px, 0, 0)`,
                      }
                    : {
                        animationDuration: `${durationSec}s`,
                        animationDelay: `${delaySec.toFixed(2)}s`,
                      }
                }
              >
                {tileIndices.map((tileIdx) => (
                  <div
                    key={tileIdx}
                    aria-hidden="true"
                    data-testid={
                      rowIndex === 0 && tileIdx === 0
                        ? 'photo-wall-sample-tile'
                        : undefined
                    }
                    className="photo-wall-tile"
                    style={{ marginRight: `${grid.gapPx}px` }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});
