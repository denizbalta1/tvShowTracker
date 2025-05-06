import { create } from "zustand";

const useTVShow = create((set) => ({
  showName: "",
  seasonCount: false,
  allSeasonsSameEpisodeCount: true,
  episodeCount: 24,
  seasonEpisodeMatching: {},
  setShowName: (value) => set((state) => ({ showName: value })),
  setAllSeasonsSameEpisodeCount: (value) =>
    set((state) => ({ allSeasonsSameEpisodeCount: value })),
  seEpisodeCount: (value) => set((state) => ({ episodeCount: value })),
  setSeasonEpisodeMatching: (value) =>
    set((state) => ({ seasonEpisodeMatching: value })),
}));
export default useTVShow;
