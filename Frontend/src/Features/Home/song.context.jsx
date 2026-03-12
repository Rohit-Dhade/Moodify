import { createContext } from "react";
import { useState } from "react";

export const songContext = createContext();

export const SongContextProvider = ({ children }) => {
  // store songs as an array (playlist)
  const [songs, setsongs] = useState([
    {
      title: "Marjaaniya [DownloadMing.Com]",
      url: "https://ik.imagekit.io/qkfj91wquz/moodify/songs/Marjaaniya__DownloadMing.Com__bG02vkDl6.mp3",
      posterUrl:
        "https://ik.imagekit.io/qkfj91wquz/moodify/posters/Marjaaniya__DownloadMing.Com__DED674qxU.jpeg",
      mood: "happy",
    },
  ]);

  const [loading, setloading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <songContext.Provider
      value={{
        loading,
        setloading,
        setsongs,
        songs,
        currentIndex,
        setCurrentIndex,
        isPlaying,
        setIsPlaying,
      }}
    >
      {children}
    </songContext.Provider>
  );
};
