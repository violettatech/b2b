// Archivo 3: chat_engine.js
// Propósito: Contener TODA la lógica del chat (el "motor").
// ¡Actualizado para soportar Imágenes, Audio y Enlaces!

// --- INICIALIZACIÓN DE ICONOS ---
function initIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    } else {
        console.warn("Lucide library not ready, retrying...");
        setTimeout(initIcons, 100); // Reintentar si lucide no está listo
    }
}
initIcons();

// --- INICIO DEL MOTOR DE CHAT ---
document.addEventListener('DOMContentLoaded', () => {
    // --- Obtener elementos del DOM ---
    const chatWindow = document.getElementById('message-container');
    const chatOptions = document.getElementById('input-container'); // Contenedor para botones o input
    const typingIndicator = document.getElementById('typing-indicator'); // "Escribiendo..."

    // Elementos específicos para el 'prompt' (entrada de texto)
    const textInputContainer = document.getElementById('text-input-container');
    const textInput = document.getElementById('chat-text-input');
    const sendButton = document.getElementById('send-button');

    // Cargar el árbol de chat desde la variable global (definida en chat_content_data.js)
    const chatTree = window.chatTree; 
    
    if (!chatTree || Object.keys(chatTree).length === 0) {
        console.error("Chat tree is empty or not loaded!");
        chatOptions.innerHTML = '<p class="text-red-500">Error: No se pudo cargar el contenido del chat.</p>';
        return;
    }

    const TYPING_SPEED = 20; // Velocidad de tipeo (ms por caracter)
    let isBotTyping = false;
    
    // Estado de la conversación (para guardar variables como el nombre)
    let chatState = {
        currentNodeKey: 'start',
        variables: {
            nombre: 'Valiente' // Valor por defecto
        }
    };

    // --- Lógica de Tipeo ---
    function typeMessage(element, text) {
        return new Promise(resolve => {
            let index = 0;
            element.innerHTML = "";
            
            function writeChar() {
                if (index < text.length) {
                    element.innerHTML += text[index];
                    index++;
                    chatWindow.scrollTop = chatWindow.scrollHeight; // Auto-scroll
                    setTimeout(writeChar, TYPING_SPEED);
                } else {
                    resolve(); // Resuelve la promesa cuando termina de escribir
                }
            }
            writeChar();
        });
    }

    // --- Lógica de Renderizado (Función Principal) ---
    async function renderChatNode(nodeKey) {
        if (!nodeKey || !chatTree[nodeKey]) {
            console.error(`Nodo no encontrado: ${nodeKey}`);
            return;
        }

        chatState.currentNodeKey = nodeKey;
        const node = chatTree[nodeKey];

        // 1. Mostrar "Escribiendo..." y pausar
        typingIndicator.style.display = 'block';
        chatOptions.style.display = 'none'; // Ocultar opciones mientras escribe
        textInputContainer.style.display = 'none'; // Ocultar input mientras escribe
        isBotTyping = true;
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simular pensamiento
        typingIndicator.style.display = 'none';
        
        // 2. Renderizar mensaje de texto del bot (si existe)
        if (node.text) {
            const messageEl = document.createElement('div');
            messageEl.className = 'w-full flex justify-start fadeInUp';
            messageEl.innerHTML = `<div class="message-bubble-violetta p-3 max-w-xs md:max-w-md"></div>`;
            
            // Reemplazar variables (ej. {nombre})
            const messageText = node.text.replace(/{nombre}/g, chatState.variables.nombre);
            chatWindow.appendChild(messageEl);
            await typeMessage(messageEl.querySelector('.message-bubble-violetta'), messageText);
        }

        // 3. Renderizar imagen (si existe)
        if (node.image) {
            await new Promise(resolve => setTimeout(resolve, 500)); // Pausa para la imagen
            const imageEl = document.createElement('div');
            imageEl.className = 'w-full flex justify-start fadeInUp';
            const imageUrl = node.image.startsWith('http') ? node.image : `https://placehold.co/400x300/f83b82/white?text=${node.image.replace(/ /g, '+')}`;
            imageEl.innerHTML = `
                <div class="message-bubble-violetta p-2 max-w-xs md:max-w-md">
                    <img src="${imageUrl}" alt="Imagen de chat" class="rounded-lg">
                </div>
            `;
            chatWindow.appendChild(imageEl);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        // 4. Renderizar audio (si existe)
        if (node.audio) {
            await new Promise(resolve => setTimeout(resolve, 800)); // Pausa para el audio
            const audioEl = document.createElement('div');
            audioEl.className = 'w-full flex justify-start fadeInUp';
            const audioUrl = node.audio.startsWith('http') ? node.audio : "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"; // Audio de ejemplo
            audioEl.innerHTML = `
                <div class="message-bubble-violetta p-3 max-w-xs md:max-w-md w-full">
                    <audio controls class="w-full">
                        <source src="${audioUrl}" type="audio/mpeg">
                        Tu navegador no soporta audio.
                    </audio>
                </div>
            `;
            chatWindow.appendChild(audioEl);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }
        
        // Pequeña pausa antes de mostrar opciones
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // 5. Decidir qué tipo de entrada mostrar (Opciones, Prompt, o Mensaje Siguiente)
        switch (node.type) {
            case 'message':
                // Si es solo un mensaje, ir al siguiente nodo automáticamente
                if (node.next) {
                    renderChatNode(node.next);
                } else {
                    isBotTyping = false; // Se detiene si no hay 'next'
                }
                break;
            case 'options':
                showOptions(node.options);
                break;
            case 'prompt':
                showPrompt(node.variable, node.next);
                break;
            default:
                isBotTyping = false;
        }
    }

    // --- Función para Mostrar Opciones (Botones) ---
    function showOptions(options) {
        chatOptions.innerHTML = ''; // Limpiar opciones anteriores
        
        options.forEach(option => {
            let button;
            // ¡NUEVA LÓGICA! Comprueba si la opción es un enlace
            if (option.url) {
                button = document.createElement('a'); // Es un <a>
                button.href = option.url;
                button.target = '_blank'; // Abrir en nueva pestaña
                button.rel = 'noopener noreferrer';
                button.className = 'chat-option-button bg-violet-100 text-violet-700'; // Estilo de enlace
            } else {
                button = document.createElement('button'); // Es un <button>
                button.className = 'chat-option-button';
                button.dataset.next = option.next;
            }
            
            // Reemplazar variables en el texto del botón
            button.innerHTML = `<span>${option.text.replace(/{nombre}/g, chatState.variables.nombre)}</span>`;
            chatOptions.appendChild(button);
        });

        chatOptions.style.display = 'flex'; // Mostrar contenedor de botones
        textInputContainer.style.display = 'none'; // Ocultar input de texto
        typingIndicator.style.display = 'none';
        isBotTyping = false;
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }
    
    // --- Función para Mostrar Entrada de Texto (Prompt) ---
    function showPrompt(variableName, nextNodeKey) {
        chatOptions.style.display = 'none'; // Ocultar botones
        textInputContainer.style.display = 'flex'; // Mostrar input de texto
        typingIndicator.style.display = 'none';
        isBotTyping = false;
        textInput.value = ''; // Limpiar input
        textInput.focus();

        // Guardar la info para el 'click' del botón Enviar
        sendButton.dataset.variable = variableName;
        sendButton.dataset.next = nextNodeKey;
    }

    // --- Event Listener para Opciones (Clics en Botones) ---
    chatOptions.addEventListener('click', (e) => {
        if (isBotTyping) return; // No hacer nada si el bot está escribiendo

        // Prevenir el bug de clic en el <span> dentro del <button>
        const clickedButton = e.target.closest('.chat-option-button');
        
        // Si es un botón normal (no un enlace <a>), procesa el siguiente nodo
        if (clickedButton && clickedButton.dataset.next) {
            const nextNodeKey = clickedButton.dataset.next;
            const userResponse = clickedButton.querySelector('span').textContent;

            // Mostrar la respuesta del usuario como una burbuja
            const userMessageEl = document.createElement('div');
            userMessageEl.className = 'w-full flex justify-end fadeInUp';
            userMessageEl.innerHTML = `
                <div class="message-bubble-user p-3 max-w-xs md:max-w-md">
                    ${userResponse}
                </div>
            `;
            chatWindow.appendChild(userMessageEl);
            chatWindow.scrollTop = chatWindow.scrollHeight;
            
            // Renderizar el siguiente nodo del bot
            renderChatNode(nextNodeKey);
        }
        // Si es un enlace (<a>), no hacemos nada aquí. El navegador se encarga.
    });

    // --- Event Listener para Entrada de Texto (Clic en Enviar) ---
    sendButton.addEventListener('click', () => {
        const userResponse = textInput.value.trim();
        if (userResponse === '' || isBotTyping) return;

        const variableName = sendButton.dataset.variable;
        const nextNodeKey = sendButton.dataset.next;

        // Guardar la variable (si aplica)
        if (variableName) {
            chatState.variables[variableName] = userResponse;
        }

        // Mostrar la respuesta del usuario
        const userMessageEl = document.createElement('div');
        userMessageEl.className = 'w-full flex justify-end fadeInUp';
        userMessageEl.innerHTML = `
            <div class="message-bubble-user p-3 max-w-xs md:max-w-md">
                ${userResponse}
            </div>
        `;
        chatWindow.appendChild(userMessageEl);
        chatWindow.scrollTop = chatWindow.scrollHeight;
        
        textInput.value = ''; // Limpiar
        
        // Renderizar el siguiente nodo del bot
        renderChatNode(nextNodeKey);
    });
    
    // Permitir enviar con "Enter"
    textInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            sendButton.click();
        }
    });

    // --- INICIALIZACIÓN ---
    // Iniciar el chat desde el nodo 'start'
    renderChatNode('start');
});

