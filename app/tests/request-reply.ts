import test from 'tape';
import { withResolvers, withTimeout } from './utils.ts';


test('Messaging patterns: Request-Reply and fire and forget', async t => {

    // Bob connects to Alice.
    let aliceApi;
    let bobApi;

    t.comment('Bob sends notice to Alice. Alice sees it.');

    t.comment('Bob sends request to Alice. Alice replies. Bob reads it.');
    const response = bobApi.request({command: 'PING'});
    const respondedTimely = withTimeout(1000, response);
    t.ok(await respondedTimely);

    const payload = (await response).payload;
    const expected = 'PONG';
    t.equal(payload, expected);
});
