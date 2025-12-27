import './App.css';
import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const WS_URL = 'https://mindfully-punctual-butterfish.cloudpub.ru/';

interface IMessage {
    text: string;
}

function App() {
    const [ socket, setSocket ] = useState<Socket | null>(null);
    const [ messages, setMessages ] = useState<IMessage[]>([]);
    const [ connected, setConnected ] = useState(false);

    useEffect(() => {
        const socketInstance = io(WS_URL);

        socketInstance.on('connect', () => {
            setConnected(true);
        });

        socketInstance.on('disconnect', () => {
            setConnected(false);
        });

        socketInstance.on('message', (message: IMessage) => {
            setMessages(prev => [ ...prev, message ]);
        });

        setSocket(socketInstance);

        return () => {
            socketInstance.disconnect();
        };
    }, []);

    return (
        <div className='container'>
            <h1>Avito Messages (Live)</h1>

            <div className={ `status ${ connected ? 'status-connected' : 'status-disconnected' }` }>
                { connected ? 'Connected' : 'Disconnected' }
            </div>

            <div className='messages'>
                {
                  messages.map((message: IMessage, index: number) => (
                      <div key={ index } className='message'>
                          { message.text }
                      </div>
                  ))
                }
            </div>
        </div>
    );
}

export default App;
