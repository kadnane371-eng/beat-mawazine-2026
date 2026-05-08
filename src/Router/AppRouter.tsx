import { Routes, Route } from "react-router-dom";

import Layout from "../components/layout/Layout";

import Home from "../pages/Home";
import Programme from "../pages/Programme";
import ArtistDetails from "../pages/ArtistDetails";
import Planning from "../pages/Planning";
import Passeport from "../pages/Passeport";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route path="programme" element={<Programme />} />

        <Route
          path="programme/:artistId"
          element={<ArtistDetails />}
        />

        <Route path="planning" element={<Planning />} />

        <Route path="passeport" element={<Passeport />} />
      </Route>
    </Routes>
  );
}