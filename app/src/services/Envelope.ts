import { Command } from "./Command";

/**
 * Think: Message container.
 */
export default interface Envelope {

    type: Command,

    payload: any,

    /**
     * @remarks
     * - It should be set/overriden by the server.
     */
    senderId?: string,

    /**
     * - Set by the sender.
     */
    destinationId?: string,

    /**
     * @remarks
     * - It should be set by the client and copied by the server.
     */
    correlationId?: string,
    //replyWith?: string,
    //inReplyTo?: string,
}

export class Envelopes {

    /**
     * Clone
     */
    static copy(x: Envelope): Envelope {
        // XXX: We could use Ramda.clone, but this works.
        // Or maybe https://developer.mozilla.org/en-US/docs/Web/API/structuredClone
        return JSON.parse(JSON.stringify(x));
    }

    static isValid(str: string) {
        // It's valid if it's a valid JSON.
        try {
            const parsed = JSON.parse(str);
            return true;
        } catch (ignoredErr) {
            return false;
        }
    }

    static parse(str: string): Envelope {
        return JSON.parse(str);
    }

}
