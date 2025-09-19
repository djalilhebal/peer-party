import { ChangeEvent, KeyboardEvent, useState } from "react";

export default function Chat() {

    const [chatInput, setChatInput] = useState('');

    // XXX: Will also handle "typing"
    function handleChatInputChange(e: ChangeEvent<HTMLInputElement>) {
        setChatInput(e.target.value);
    }

    function handleChatInputKeydown(e: KeyboardEvent) {
        if (e.key === 'Enter' && !e.shiftKey) {

            if (chatInput.trim()) {
                const message = chatInput;
                setChatInput('');
                // TODO:
                console.log('Send', {command:'MSG', payload: message});
            }
        }
    }

    return (
        <section
            className="theater__chat"
            >

            {/* Header containing roomName */}

            {/* Tabs: Chat, Participants, and App info */}

            
            <div className="messagesList">
                <ol>
                </ol>
            </div>

            {/* Typing */}

            <input
                value={chatInput}
                onChange={handleChatInputChange}
                onKeyDown={handleChatInputKeydown}
                className="messageBox"
                placeholder="Send a message" aria-label="Send a message"
                />
        </section>
    );
}
