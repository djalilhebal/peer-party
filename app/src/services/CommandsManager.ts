import { ActiveParticipant, Participant } from "../model/Participant.ts";
import { Role } from "../model/Role.ts";
import VideoManager from "../model/VideoManager.ts";
import AbstractSession from "./AbstractSession.ts";
import { Command } from "./Command.ts";
import Envelope from "./Envelope.ts";

/**
 * CommandsManager?
 */
export default class Controller {

    private readonly current: ActiveParticipant;
    private readonly session: AbstractSession;
    private readonly video: VideoManager;
    private readonly store;

    constructor({info, video, store, session}) {
        this.current = info;
        this.session = session;
        this.video = video;
    }

    private isOwner() {
        return this.current.role === Role.OWNER;
    }

    private isViewer() {
        return this.current.role === Role.VIEWER;
    }

    acceptsCommand(envelope) {
        // command from Owner, obey master.
        if (this.isViewer()) {
            return true;
        }
        
        // isOwner
        // XXX: Is there a command we should not accept from them?
        if (envelope.command) {
            return true;
        }
    }

    handleCommand(x: Envelope) {
        let result: any;
        let expectsReply = !!x.correlationId;
        
        switch (x.type) {
            case Command.VIDEO_STATE:
                if (x.payload === null) {
                    result = this.video.getState();
                } else {
                    this.video.setState(x.payload);
                }
            break;

            case Command.NICK:
                const users = this.store.participants;
                
                const requestedNick = x.payload as string;
                const found = users.find((p: Participant) => p.nick === requestedNick);
                if (!found) {
                    const newParticipant: Participant = {
                        id: x.senderId!,
                        nick: requestedNick,
                    };
                    this.store.registerNick(x.senderId, requestedNick);
                    result = true;
                } else {
                    // Ok, it is already registered, but maybe it's the same person rejoining or undoing the form input.
                    result = x.senderId === found.id;
                }

            break;
        }

        if (expectsReply) {
            this.session.send({
                type: Command.VIDEO_STATE,
                payload: result,
                correlationId: x.correlationId,
            }, x.senderId!);
        }

    }

}
