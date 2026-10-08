import { create } from "zustand";

const useTVShow = create((set) => ({
  showName: "",
  seasonCount: false,
  allSeasonsSameEpisodeCount: true,
  episodeCount: 24,
  seasonEpisodeMatching: {},
  setShowName: (value) => set({ showName: value }),
  setAllSeasonsSameEpisodeCount: (value) =>
    set({ allSeasonsSameEpisodeCount: value }),
  setEpisodeCount: (value) => set({ episodeCount: value }),
  setSeasonEpisodeMatching: (value) =>
    set({ seasonEpisodeMatching: value }),
}));
export default useTVShow;
