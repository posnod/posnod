import React from "react";
import Button from "@/components/foundations/Button";
import PlayIcon from "@/components/icons/pages/PlayIcon";
import NoteIcon from "@/components/icons/pages/NoteIcon";
import LinearMoreOptions from "@/components/icons/pages/LinearMoreOptions";
import FooterLinks from "@/app/FooterPage/Footer";
import { useUnits } from "@/hooks/useDummy";

const RecordIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none" />
  </svg>
);

const MoreIcon = () => <LinearMoreOptions />;

// Komponen Meta Info
const MetaInfo = ({ timeAgo, views, votes }) => {
  if (!timeAgo && !views && !votes) return null;
  return (
    <div className="flex items-center gap-2 text-body-sm">
      {timeAgo && <span className="text-secondary">{timeAgo}</span>}
      {timeAgo && views && <span className="text-secondary">·</span>}
      {views && <span className="text-primary ">{views}</span>}
      {votes && <span className="text-primary">{votes}</span>}
      <Button
        variant="text"
        size="sm"
        radius="full"
        className="px-0!"
        aria-label="Opsi lainnya"
      >
        <MoreIcon />
      </Button>
    </div>
  );
};

// Komponen Unit Card
const UnitCard = ({ unit }) => {
  return (
    <div className="bg-white radius-16 overflow-hidden">
      {/* Area atas: badge status dan/atau baris durasi */}
      {(unit.status || unit.duration) && (
        <div className="px-4 pt-3 space-y-2">
          {unit.status && (
            <div className="inline-flex items-center gap-1.5 bg-tertiary text-primary text-caption font-medium px-3 py-1 rounded-full">
              <RecordIcon />
              <span>{unit.status}</span>
            </div>
          )}

          {unit.duration && (
            <div className="flex items-center gap-3 text-body-sm text-secondary">
              {unit.type === "video" ? (
                <span className="flex items-center gap-1.5">
                  <PlayIcon />
                  {unit.duration}
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <NoteIcon />
                  {unit.duration}
                </span>
              )}
              {unit.articleAvailable && (
                <>
                  <span>·</span>
                  <span className="flex items-center gap-1.5">
                    <NoteIcon />
                    Artikel tersedia
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* Image */}
      <div className="px-4 pt-2">
        <div className="relative w-full h-44 radius-16 overflow-hidden bg-tertiary">
          <img
            src={unit.image}
            alt={unit.title || "Unit thumbnail"}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Content */}
      {(unit.timeAgo || unit.title) && (
        <div className="px-4 pt-3 pb-3">
          <MetaInfo
            timeAgo={unit.timeAgo}
            views={unit.views}
            votes={unit.votes}
          />

          {unit.title && (
            <>
              <h3 className="mt-2 text-body-base font-semibold text-primary leading-snug">
                {unit.title}
              </h3>
              <p className="mt-1 text-body-sm text-secondary leading-relaxed line-clamp-2">
                {unit.description}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
};

// Komponen Utama
const DaftarUnit = () => {
  const { units, loading, error } = useUnits();

  if (loading) {
    return (
      <div className="min-h-screen pb-8 px-2 -mt-4">
        <div className="container-form mx-auto">
          <h1 className="text-body-sm font-medium text-primary mb-2 px-1">
            Daftar Unit
          </h1>
          <p className="text-caption text-secondary">Memuat unit...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pb-8 px-2 -mt-4">
        <div className="container-form mx-auto">
          <h1 className="text-body-sm font-medium text-primary mb-2 px-1">
            Daftar Unit
          </h1>
          <p className="text-caption text-error">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-8 px-2 -mt-4">
      <div className="container-form mx-auto">
        {/* Header — langsung di atas tanpa margin */}
        <h1 className="text-body-sm font-medium text-primary mb-2 px-1">
          Daftar Unit
        </h1>

        {/* Unit List */}
        <div className="space-y-5">
          {units.map((unit) => (
            <UnitCard key={unit.id} unit={unit} />
          ))}
        </div>

        {/* Footer */}
        <FooterLinks />
      </div>
    </div>
  );
};

export default DaftarUnit;