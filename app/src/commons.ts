
const ROOM_URL_PARAM = 'room';

export function getRoomKeyFromUrl() {
    const searchParams = new URLSearchParams(document.location.search);
    return searchParams.get(ROOM_URL_PARAM);
}

/**
 * Given a basename (e.g. `Unicorn.mp4`), return the basename without extension. AKA "stem" or "filename".
 * 
 * Should be using Node's `path.basename` and `path.extname`
 *  - https://nodejs.org/api/path.html#pathbasenamepath-suffix
 *  - https://nodejs.org/api/path.html#pathextnamepath
 */
export function fileTitle(name: string) {
    return name.substring(0, name.lastIndexOf('.'));
}
