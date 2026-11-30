import { create } from 'zustand';

export const useLoaderStore = create((set, get) => ({
  showLoader: false,
  startLoading: () => {
    if (get().showLoader) return

    const audio = document.getElementById('loading-audio')
    if (audio instanceof HTMLAudioElement) {
      audio.currentTime = 0
      audio.play().catch((error) => console.error('Loading audio play failed:', error))
    } else {
      console.error('Loading audio element is unavailable.')
    }
    set({ showLoader: true })
  },
  finishLoading: () => set({ showLoader: false }),
}));
