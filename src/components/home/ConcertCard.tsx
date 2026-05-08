type ConcertCardProps = {
  artist: string;
  scene: string;
  genre: string;
  time: string;
};

export default function ConcertCard({
  artist,
  scene,
  genre,
  time,
}: ConcertCardProps) {
  return (
    <div className="bg-[#0f172a] border border-yellow-400 rounded-3xl p-6 mt-12">

    

      <h2 className="text-4xl font-bold text-white">
        {artist}
      </h2>

      <div className="mt-6 space-y-2 text-gray-300">
        <img className="w-80" src= "src/assets/téléchargement.jpg"/>
        <p>📍 {scene}</p>

        <p>🎵 {genre}</p>

        <p>⏰ {time}</p>
      </div>

    

      <div className="flex gap-4 mt-8">
        <button className="border border-yellow-400 text-yellow-400 px-5 py-3 rounded-xl">
          J'y étais
        </button>

        <button className="bg-green-400 text-black px-5 py-3 rounded-xl font-semibold">
          Ajouter à mon planning
        </button>
      </div>
    </div>
  );
}