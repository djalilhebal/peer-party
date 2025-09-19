import { VideoState } from "./VideoState";

export default class VideoManager {
    videoEl: HTMLVideoElement;

    constructor(videoEl: HTMLVideoElement) {
        this.videoEl = videoEl;
    }

    getState(): VideoState {
        return {
            paused: this.videoEl.paused,
            position: this.videoEl.currentTime,
        };
    }
    
    /**
     * Returns whether the vid was actually changed.
     * For example, if the vid is paused and someone pauses it again, its state has not really changed.
     */
    setState(newState: VideoState) {
        if (newState.paused) {
            this.videoEl.pause();
        } else {
            this.videoEl.play();
        }

        // We don't want the user to feel an "abrupt" change.
        // Imagine Ciel is at 10:25.7 and Alice tells him to sync to 10:26.1.
        // In this scenario, Ciel should not seek.
        // Kinda a quality of life check.
        const shouldSeek = !isCloseEnough(newState.position, this.videoEl.currentTime);
        if (shouldSeek) {
            // XXX: Maybe replace `.currentTime = position` with `.fastSeek(position)`
            this.videoEl.currentTime = newState.position;
        }

        return true;
    }

}

function isCloseEnough(newT: number, currentT: number, diffMillis = 1000) {
    return Math.abs(newT - currentT) < diffMillis;
}
