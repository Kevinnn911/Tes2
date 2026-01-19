
const KevinChat = ({ student }) => {
    const [messages, setMessages] = React.useState([
        { role: 'ai', text: `Halo ${student.name.split(' ')[0]}! Saya Kevin, asisten virtualmu. Ada yang bisa saya bantu?` }
    ]);
    const [input, setInput] = React.useState('');
    const [isMinimized, setIsMinimized] = React.useState(true);
    const messagesEndRef = React.useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    React.useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');

        // Mock AI Response
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'ai', text: "Maaf, saya belum bisa menjawab pertanyaan itu saat ini." }]);
        }, 1000);
    };

    return (
        React.createElement('div', { className: `chat-container ${isMinimized ? 'minimized' : ''}` },
            React.createElement('div', { className: 'chat-header', onClick: () => setIsMinimized(!isMinimized) },
                React.createElement('h3', null, 'Tanya Kevin'),
                React.createElement('button', { style: { background: 'none', border: 'none', color: 'white', cursor: 'pointer' } }, 
                    isMinimized ? React.createElement(Icon, { name: 'message-circle' }) : React.createElement(Icon, { name: 'x' })
                )
            ),
            !isMinimized && React.createElement(React.Fragment, null,
                React.createElement('div', { className: 'chat-body' },
                    messages.map((msg, idx) => (
                        React.createElement('div', { key: idx, className: `chat-message ${msg.role}` },
                            React.createElement('div', { className: 'message-bubble' }, msg.text)
                        )
                    )),
                    React.createElement('div', { ref: messagesEndRef })
                ),
                React.createElement('div', { className: 'chat-footer' },
                    React.createElement('form', { onSubmit: handleSend },
                        React.createElement('input', {
                            type: 'text',
                            value: input,
                            onChange: (e) => setInput(e.target.value),
                            placeholder: 'Ketik pesan...'
                        }),
                        React.createElement('button', { type: 'submit', disabled: !input.trim() },
                            React.createElement(Icon, { name: 'send' })
                        )
                    )
                )
            )
        )
    );
};
