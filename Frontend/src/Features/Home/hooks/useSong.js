import { useContext } from "react";
import { getSongs } from "../services/song.api";
import { songContext } from "../song.context";

export const useSong = () => {
  const context = useContext(songContext);

  const { loading, setloading, songs, setsongs, currentIndex, setCurrentIndex, isPlaying, setIsPlaying } = context;

  async function handleGetSong({ mood }){
    setloading(true);
    const data = await getSongs({ mood });
    setsongs(data);
    setloading(false);
  }

  return { loading, songs, handleGetSong, currentIndex, setCurrentIndex, isPlaying, setIsPlaying };
};
