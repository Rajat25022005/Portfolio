import React, { useEffect, useId, useRef } from 'react';
import LiquidGlassButton from './LiquidGlassButton';
import { CATEGORY_LABELS } from '../data/projectThemes';

const ProjectDetailDialog = ({ project, theme, onClose }) => {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose?.();
    };

    dialog.addEventListener('close', handleClose);

    // Safari fallback for <dialog closedby="any">
    let cleanupBackdrop = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupBackdrop = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupBackdrop();
    };
  }, [onClose]);

  const categoryLabel = project
    ? CATEGORY_LABELS[project.category] || project.category
    : '';

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="project-dialog"
    >
      {project && (
        <div
          className="p-7 md:p-9"
          style={{
            backgroundImage: theme
              ? `linear-gradient(145deg, ${theme.wash} 0%, rgba(0, 0, 0, 0) 58%)`
              : undefined,
          }}
        >
          <div className="flex items-start justify-between gap-4 mb-5">
            <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-fg2">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: theme?.dot || '#a8a69e' }}
              />
              {categoryLabel}
            </span>

            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close project details"
                className="glass-bubble w-9 h-9 inline-flex items-center justify-center text-fg text-base font-medium cursor-pointer"
              >
                <span className="relative z-10">×</span>
              </button>
            </form>
          </div>

          <h1
            id={titleId}
            className="font-display text-[clamp(1.6rem,3.5vw,2.2rem)] font-extrabold tracking-[-0.03em] leading-[1.1] mb-4"
          >
            {project.title}
          </h1>

          <p className="text-[0.96rem] leading-[1.72] text-fg2 mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[0.72rem] px-3 py-1 rounded-full border border-border text-fg2"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-border">
            {project.links?.live && (
              <LiquidGlassButton
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                variant="primary"
                size="md"
              >
                <span>Open Live App</span>
                <span aria-hidden="true">↗</span>
              </LiquidGlassButton>
            )}
            {project.links?.github && (
              <LiquidGlassButton
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                variant={project.links?.live ? 'glass' : 'primary'}
                size="md"
              >
                <span>View on GitHub</span>
                <span aria-hidden="true">↗</span>
              </LiquidGlassButton>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
};

export default ProjectDetailDialog;
