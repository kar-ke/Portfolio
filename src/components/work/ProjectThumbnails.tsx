import { memo } from 'react';
import type { ProjectThumbnailVariant } from '../../config/portfolio';

interface ProjectThumbnailFrameProps {
  variant: ProjectThumbnailVariant;
  src: string;
  alt: string;
}

/** Fixed-size showcase container framing each uploaded project thumbnail with 34px radius, 1px #D9D9D9 border, and overflow clipping. */
export const ProjectThumbnailFrame = memo(function ProjectThumbnailFrame({
  variant,
  src,
  alt,
}: ProjectThumbnailFrameProps) {
  return (
    <div
      data-testid={`project-thumbnail-${variant}`}
      className="relative w-full max-w-[560px] aspect-[560/392] sm:w-[560px] sm:h-[392px] sm:aspect-auto shrink-0 select-none overflow-hidden rounded-[34px] border border-[#D9D9D9] bg-white"
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center block"
      />
    </div>
  );
});
