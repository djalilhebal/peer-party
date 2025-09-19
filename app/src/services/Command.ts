export enum Command {

    /**
     * Send (text) message.
     *
     * **Details**:
     * - Type: request
     * - Custom command!
     */
    MSG,

    /**
     * For healthbeat and testing.
     */
    PING,

    PONG,

    /**
     * Register a nickname.
     *
     * **Details**:
     * - Type: request
     * - Payload: `string`
     * - result: `true`
     * - possible errors include: ERR_NICKNAMEINUSE and ERR_ERRONEUSNICKNAME
     */
    NICK,
    
    /**
     * Get list of current participants' nicks.
     * 
     * **Details**:
     * - Type: request
     */
    NAMES,

    /**
     * Get the room's topic (AKA room name).
     * 
     * **Details**:
     * - Type: request
     * - Result: `string`
     */
    TOPIC,
    
    /**
     * Get or put the video state.
     * 
     * **Details**:
     * - Type: request
     * - Payload: `null | VideoState`
     * - Custom command!
     */
    VIDEO_STATE,

    /**
     * Set user's "typing" status.
     * 
     * **Details**:
     * - Type: notice
     */
    TYPING,

    /**
     * Set user's "away" status.
     * 
     * **Details**:
     * - Type: notice
     */
    AWAY,
}
