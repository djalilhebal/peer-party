import { AbstractSession } from ".";

// WIP
export default class PeerjsSession extends AbstractSession {

    constructor() {
        super();
    }

    private acceptsConnection(conn) {
        // isOwner ? true : false
        return false;
    }

    

}
