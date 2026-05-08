import ConcertCard from"../components/home/ConcertCard";
import hero from "../assets/olm.jpg";

export default function Home() {
  return (
    <section
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${hero})`,
      }}
    >
      <div className="min-h-screen bg-black/60 flex items-center p-8">
        
        <div className="max-w-2xl text-white">
          <p className="text-white text-6xl font-semibold">
            MAWAZIN 2026
          </p>

          <h1 className=" text-yellow-400 text-5xl font-medium mt-4">
            Rythmes du Monde
          </h1>

          <p className="text-gray-200 mt-6 text-lg">
           LE PLUS GRAND FESTIVAL
            <br/>
           DE MUSIQUE AU MONDE 
         </p>
          <div className="mt-8">
            <p className="text-3xl text-green-400 font-bold">
              19 → 27 Juin 2026
              </p>

            <p className="mt-2 text-gray-300">
              Rabat, Maroc
            </p>
          </div>
          <ConcertCard
           artist="THE WEEKND"
           scene="OLM Souissi"
           genre="POP/R&B"
           time="21:30"
         />
        </div>

      </div>
    </section>
  );
}