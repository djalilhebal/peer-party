import Chat from "./Chat";

import './Theater.css';

/**
 * AKA WatchPage
 */
export default function Theater({videoInfo}: {videoInfo: {fileObj: string}}) {

    function pushVideoState() {
        // TODO
    }

    return (
        <main className="theater">
            <video className="theater__video" src={videoInfo.fileObj} controls={true}
                onPause={pushVideoState} onPlay={pushVideoState} onSeeked={pushVideoState}>
            </video>
            <Chat />
        </main>
    );
}
