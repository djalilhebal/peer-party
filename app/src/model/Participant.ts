import { TypingStatus } from "./Typing"
import { Role } from "./Role"

export interface Participant {

    /**
     * Public ID
     */
    id: string,

    /**
     * Nickname
     */
    nick: string,

    // TODO
    typing?: {
        status: TypingStatus,
        /** ISO */
        timestamp: string,
    }

}

export interface ActiveParticipant extends Participant {
    role: Role
}
