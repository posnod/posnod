import PesanIllustra from '../illustrator/pesanIllustra.jsx';

export default function MessageEmptyState({ onStartMessage }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-6 mt-40">
      <PesanIllustra className="w-32 h-28" />

      <h3 className="mt-6 text-h6 text-primary">
        Mulai percakapan
      </h3>

      <p className="mt-2 text-body-sm text-secondary">
        Diskusi dan pesan pribadi akan ditampilkan disini.
      </p>

      <button
        onClick={onStartMessage}
        className="mt-5 btn btn-fill btn-md radius-32"
      >
        Mulai pesan
      </button>
    </div>
  );
}
