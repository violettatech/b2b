// Archivo 2: chat_content_data.js
// Propósito: Contener el árbol de chat.
// ¡Actualizado con todos los flujos!

Object.assign(window.chatTree, {
  "start": {
    "text": "¡Estas son todas las acciones que puedes hacer! 👆🏽 Contesta con la palabra de la que quieres hacer en este momento. Ejemplo: platicar, curiosear",
    "options": [
      { "text": "Platicar 💬", "next": "menuPlaticar" },
      { "text": "Curiosear 🔭", "next": "menuCuriosear" }
    ],
    "type": "options"
  },
  "menuCuriosear": {
    "text": "¡Perfecto! Curiosear es increíble. Esta sección estará lista muy pronto. ¿Volvemos al menú?",
    "options": [
      { "text": "Volver al menú", "next": "start" }
    ],
    "type": "options"
  },
  "menuPlaticar": {
    "text": "¡Amo! ¿En qué objetivo quieres trabajar hoy? 🔮 Escribe el número de la opción:",
    "options": [
      { "text": "1. Quiero sentirme tranquilx por una ruptura ❤️‍🩹", "next": "menuRuptura" },
      { "text": "2. Quiero crear una relación sana con una persona especial 💕", "next": "pronto" },
      { "text": "3. Quiero sentirme bien conmigo mismx ✨", "next": "menuAmorPropio" }
    ],
    "type": "options"
  },
  
  // --- FLUJO RUPTURA (1) ---
  "menuRuptura": {
    "text": "Terminar una relación puede doler mucho. No estás solx, cuentas conmigo en este proceso 🔮. ¿Estás pasando por alguno de estos momentos?",
    "options": [
      { "text": "Ya corté ✂️", "next": "introYaCorte" },
      { "text": "Quiero cortar", "next": "pronto" },
      { "text": "No sé si quiero cortar", "next": "introNoSeSiQuieroCortar" }
    ],
    "type": "options"
  },
  
  // --- SUB-FLUJO: "YA CORTÉ" (1.1) ---
  "introYaCorte": {
    "text": "Cortar es difícil. Esto que sientes puede ser intenso pero recuerda que las emociones no duran para siempre ✂️😢",
    "next": "dueloIntro",
    "type": "message"
  },
  "dueloIntro": {
    "text": "Cuando termina una relación, acaba un proyecto de vida y esto causa un duelo amoroso ❤️‍🩹. Al principio cuesta aceptar que terminó y puedes tener muuchas ganas de buscar a tu ex 😵‍💫",
    "options": [
      { "text": "Sí dan ganas ⚡️", "next": "duelo_1" },
      { "text": "Cero 🥺", "next": "duelo_cero_ganas" }
    ],
    "type": "options"
  },
  "duelo_1": {
    "text": "¡Pero el ciclo no se cierra así, {nombre}! 🙈",
    "options": [
      { "text": "Jaja la voy a guardar", "next": "duelo_si_ganas" },
      { "text": "No me gustó", "next": "duelo_si_ganas" }
    ],
    "type": "options"
  },
  "duelo_si_ganas": {
    "text": "Sé que puede ser muy difícil resistir las ganas de escribirle. ¡Para eso estoy aquí! Este es tu espacio para desahogarte.",
    "next": "duelo_si_ganas_2",
    "type": "message"
  },
  "duelo_si_ganas_2": {
    "text": "Puedes escribir aquí todo eso que quieres decirle a tu ex ✏️:",
    "next": "duelo_prompt",
    "type": "message"
  },
  "duelo_cero_ganas": {
    "text": "🙌🏾 Vas un paso adelante {nombre}.",
    "next": "duelo_cero_ganas_2",
    "type": "message"
  },
  "duelo_cero_ganas_2": {
    "text": "Aunque ya no lx busquemos, casi siempre hay algo que nos queda por decir. Este es tu espacio para deshaogarte.",
    "next": "duelo_prompt",
    "type": "message"
  },
  "duelo_prompt": {
    "text": "Escribe aquí tu mensaje...",
    "type": "prompt",
    "variable": "desahogoEx",
    "next": "duelo_prompt_fin"
  },
  "duelo_prompt_fin": {
    "text": "Gracias por soltarlo. Eres muy valiente. Escribir ayuda a procesar el dolor. ¿Qué se te antoja hacer ahora?",
    "next": "duelo_fin_opciones",
    "type": "message"
  },
   "duelo_fin_opciones": {
    "text": "¿Qué se te antoja hacer ahora?",
    "options": [
      { "text": "Hábitos post ✂️", "next": "pronto" },
      { "text": "Reconstruir amor propio", "next": "pronto" },
      { "text": "Volver al menú principal", "next": "start" }
    ],
    "type": "options"
  },
  
  // --- SUB-FLUJO "NO SÉ SI QUIERO CORTAR" (1.3) ---
  "introNoSeSiQuieroCortar": {
    "text": "Tener dudas es parte normal de una relación. Las dudas nos permiten evaluar qué es mejor para nosotrxs.",
    "next": "noSeSi_1",
    "type": "message"
  },
  "noSeSi_1": {
    "text": "Decidir terminar es un proceso donde nos hacemos muchísimas preguntas y evaluamos lo que queremos. Así que tomar una decisión no es fácil. Pero ntp, estoy para acompañarte a reflexionar.",
    "options": [
      { "text": "¡Va, gracias!", "next": "noSeSi_2" }
    ],
    "type": "options"
  },
  "noSeSi_2": {
    "text": "¿De qué quieres platicar?",
    "next": "menuNoSeSi",
    "type": "message"
  },
  "menuNoSeSi": {
    "text": "¿De qué quieres platicar?",
    "options": [
      { "text": "Nombrar eso que siento 💬", "next": "pronto" },
      { "text": "Miedo a decidir 😰", "next": "pronto" },
      { "text": "Dependencia emocional 💘", "next": "pronto" },
      { "text": "Volver al menú", "next": "start" }
    ],
    "type": "options"
  },

  // --- FLUJO AMOR PROPIO (3) ---
  "menuAmorPropio": {
    "text": "Ufff... Me encanta que quieras hablar de esto. Es súper importante cuidar la relación que tenemos con nosotrxs mismxs.",
    "options": [
      { "text": "Ya sé...", "next": "amorPropio_1" }
    ],
    "type": "options"
  },
  "amorPropio_1": {
    "text": "Escucho que muy seguido las personas dicen \"¡No tengo autoestima!\". Pero la autoestima no es todo o nada, es algo fluido que cambia con el tiempo.",
    "next": "amorPropio_2",
    "type": "message"
  },
  "amorPropio_2": {
    "text": "Una baja autoestima, puede afectar cómo nos sentimos, las actividades que elegimos y las relaciones que tenemos con otras personas.",
    "options": [
      { "text": "¿Entonces qué hago 😳?", "next": "amorPropio_3" }
    ],
    "type": "options"
  },
  "amorPropio_3": {
    "text": "Aquí estoy contigo para acompañarte 🔮. Te preparé un par de cosas que podemos hacer para que te sientas mejor contigo. ¿Cuál se te antoja?",
    "options": [
      { "text": "Quiz de autoestima 💟", "next": "quizAutoestima_intro_1" },
      { "text": "Historia interactiva 📼🕹", "next": "historia_intro_1" },
      { "text": "Mailing de autocompasión 💌", "next": "mailing_intro_1" }
    ],
    "type": "options"
  },

  // --- FLUJO QUIZ DE AUTOESTIMA ---
  "quizAutoestima_intro_1": {
    "text": "¡Super {nombre}! Empecemos con el quiz...",
    "next": "quizAutoestima_intro_2",
    "type": "message"
  },
  "quizAutoestima_intro_2": {
    "text": "Te voy a enseñar 10 frases sobre la relación contigo mismx.",
    "next": "quizAutoestima_intro_3",
    "type": "message"
  },
  "quizAutoestima_intro_3": {
    "text": "Responde pulsando en los botones, indicando con qué frecuencia te sientes de esa manera:\nPocas veces\nAlgunas veces\nMuchas veces",
    "next": "quizAutoestima_intro_4",
    "type": "message"
  },
  "quizAutoestima_intro_4": {
    "text": "¿Listx?",
    "options": [
      { "text": "Venga 🙌🏾", "next": "quizAutoestima_q1" }
    ],
    "type": "options"
  },
  "quizAutoestima_q1": {
    "text": "1. En general, estoy satisfechx conmigo mismo.",
    "options": [
      { "text": "Pocas veces", "next": "quizAutoestima_q2" },
      { "text": "Algunas veces", "next": "quizAutoestima_q2" },
      { "text": "Muchas veces", "next": "quizAutoestima_q2" }
    ],
    "type": "options"
  },
  "quizAutoestima_q2": {
    "text": "2. A veces pienso que no soy buenx en nada.",
    "options": [
      { "text": "Pocas veces", "next": "quizAutoestima_q3" },
      { "text": "Algunas veces", "next": "quizAutoestima_q3" },
      { "text": "Muchas veces", "next": "quizAutoestima_q3" }
    ],
    "type": "options"
  },
  "quizAutoestima_q3": {
    "text": "3. Tengo la sensación de que poseo algunas buenas cualidades.",
    "options": [
      { "text": "Pocas veces", "next": "quizAutoestima_q4" },
      { "text": "Algunas veces", "next": "quizAutoestima_q4" },
      { "text": "Muchas veces", "next": "quizAutoestima_q4" }
    ],
    "type": "options"
  },
  "quizAutoestima_q4": {
    "text": "4. Soy capaz de hacer las cosas tan bien como la mayoría de las personas.",
    "options": [
      { "text": "Pocas veces", "next": "quizAutoestima_q5" },
      { "text": "Algunas veces", "next": "quizAutoestima_q5" },
      { "text": "Muchas veces", "next": "quizAutoestima_q5" }
    ],
    "type": "options"
  },
  "quizAutoestima_q5": {
    "text": "5. Siento que no tengo demasiadas cosas de las que sentirme orgullosx.",
    "options": [
      { "text": "Pocas veces", "next": "quizAutoestima_q6" },
      { "text": "Algunas veces", "next": "quizAutoestima_q6" },
      { "text": "Muchas veces", "next": "quizAutoestima_q6" }
    ],
    "type": "options"
  },
  "quizAutoestima_q6": {
    "text": "6. A veces me siento realmente inútil.",
    "options": [
      { "text": "Pocas veces", "next": "quizAutoestima_q7" },
      { "text": "Algunas veces", "next": "quizAutoestima_q7" },
      { "text": "Muchas veces", "next": "quizAutoestima_q7" }
    ],
    "type": "options"
  },
  "quizAutoestima_q7": {
    "text": "7. Tengo la sensación de que soy una persona de valía al menos igual que la mayoría de la gente.",
    "options": [
      { "text": "Pocas veces", "next": "quizAutoestima_q8" },
      { "text": "Algunas veces", "next": "quizAutoestima_q8" },
      { "text": "Muchas veces", "next": "quizAutoestima_q8" }
    ],
    "type": "options"
  },
  "quizAutoestima_q8": {
    "text": "8. Me gustaría poder tener más respeto por mí mismx.",
    "options": [
      { "text": "Pocas veces", "next": "quizAutoestima_q9" },
      { "text": "Algunas veces", "next": "quizAutoestima_q9" },
      { "text": "Muchas veces", "next": "quizAutoestima_q9" }
    ],
    "type": "options"
  },
  "quizAutoestima_q9": {
    "text": "9. A veces estoy convencidx de que no sirvo para nada.",
    "options": [
      { "text": "Pocas veces", "next": "quizAutoestima_q10" },
      { "text": "Algunas veces", "next": "quizAutoestima_q10" },
      { "text": "Muchas veces", "next": "quizAutoestima_q10" }
    ],
    "type": "options"
  },
  "quizAutoestima_q10": {
    "text": "10. Tomo una actitud positiva hacia mí mismx.",
    "options": [
      { "text": "Pocas veces", "next": "quizAutoestima_fin" },
      { "text": "Algunas veces", "next": "quizAutoestima_fin" },
      { "text": "Muchas veces", "next": "quizAutoestima_fin" }
    ],
    "type": "options"
  },
  "quizAutoestima_fin": {
    "text": "¡Gracias por tus respuestas, {nombre}! 💖",
    "next": "quizAutoestima_fin_menu",
    "type": "message"
  },
  "quizAutoestima_fin_menu": {
    "text": "¿Qué se te antoja hacer ahora?",
    "options": [
      { "text": "Volver al menú de Amor Propio", "next": "amorPropio_3" },
      { "text": "Volver al menú principal", "next": "start" }
    ],
    "type": "options"
  },

  // --- FLUJO HISTORIA INTERACTIVA ---
  "historia_intro_1": {
    "text": "Gran decisión 🌟",
    "next": "historia_intro_2",
    "type": "message"
  },
  "historia_intro_2": {
    "text": "Esta historia interactiva es para que reflexionemos juntxs sobre los estereotipos de belleza y el amor propio.",
    "options": [
      { "text": "¡Okay!", "next": "historia_intro_3" }
    ],
    "type": "options"
  },
  "historia_intro_3": {
    "text": "Antes de empezar, quiero decirte que esta es una sección diferente. En lugar de mandarte mensajes, te voy a mandar notas de voz y fotos, ¿te late?",
    "options": [
      { "text": "¡Va!", "next": "historia_paso_1" },
      { "text": "No tanto pero intentemos", "next": "historia_paso_1_alt" }
    ],
    "type": "options"
  },
  "historia_paso_1_alt": {
    "text": "Sé que tal vez no estás acostumbradx a esto, pero te invito a darle una oportunidad. ¡Empecemos!",
    "next": "historia_paso_1",
    "type": "message"
  },
  "historia_paso_1": {
    "text": "¡Super! Pues empecemos...",
    "image": "Personaje en Times Square", // URL de placeholder
    "audio": "audio_historia_1", // URL de placeholder
    "next": "historia_paso_2",
    "type": "message" 
  },
  "historia_paso_2": {
    "text": "...", // El texto del audio va aquí
    "options": [
      { "text": "Wow, qué fuerte", "next": "historia_fin" },
      { "text": "No lo había pensado así", "next": "historia_fin" }
    ],
    "type": "options"
  },
  "historia_fin": {
    "text": "Gracias por ayudarme a mejorar ✨. ¿Qué se te antoja hacer ahora?",
    "options": [
      { "text": "Volver al menú de Amor Propio", "next": "amorPropio_3" },
      { "text": "Volver al menú principal", "next": "start" }
    ],
    "type": "options"
  },

  // --- ¡NUEVO FLUJO! MAILING DE AUTOCOMPASIÓN ---
  "mailing_intro_1": {
    "text": "¡Súper! 🌟",
    "next": "mailing_intro_2",
    "type": "message"
  },
  "mailing_intro_2": {
    "text": "Este es un ejercicio que diseñé para ayudarte a desarrollar la autocompasión 💌",
    "options": [
      { "text": "¿La qué?", "next": "mailing_definicion_1" }
    ],
    "type": "options"
  },
  "mailing_definicion_1": {
    "text": "La autocompasión es sentir cariño y bondad hacia unx mismx 💗",
    "next": "mailing_definicion_2",
    "type": "message"
  },
  "mailing_definicion_2": {
    "text": "Es la capacidad de percibir tu sufrimiento y brindarte consuelo a ti mismx cuando te sientes mal ❤️‍🩹",
     "options": [
      { "text": "Suena bien 🙃", "next": "mailing_definicion_3" }
    ],
    "type": "options"
  },
  "mailing_definicion_3": {
    "text": "Ser autocompasivx también es entender que los errores son parte de ser humanx",
    "next": "mailing_definicion_4",
    "type": "message"
  },
  "mailing_definicion_4": {
    "text": "Y que equivocarnos no disminuye nuestro valor como personas 🌟",
     "options": [
      { "text": "Necesitaba escucharlo 🤭", "next": "mailing_explicacion_1" }
    ],
    "type": "options"
  },
  "mailing_explicacion_1": {
    "text": "Para desarrollar la autocompasión te preparé un reto de mailing de 9 días.",
    "options": [
      { "text": "¿Un mailing?", "next": "mailing_explicacion_2" }
    ],
    "type": "options"
  },
  "mailing_explicacion_2": {
    "text": "Por 9 días te voy a mandar unas preguntas de autocompasión por correo electrónico 💌",
    "next": "mailing_explicacion_3",
    "type": "message"
  },
  "mailing_explicacion_3": {
    "text": "Estas preguntas son para ti {nombre}, para que tengas un ratito contigx mismx.",
    "options": [
      { "text": "¿Cómo empiezo? 🙌🏾", "next": "mailing_link" }
    ],
    "type": "options"
  },
  "mailing_link": {
    "text": "Da click en este link para registrarte:",
    "options": [
      { "text": "Registrarme al mailing 💌", "url": "https://www.holasoyvioletta.com/" }, // URL de ejemplo
      { "text": "No, gracias", "next": "mailing_fin_no_registro" }
    ],
    "type": "options"
  },
  "mailing_fin_no_registro": {
    "text": "¡No te preocupes! Podemos hacer otra cosa.",
    "options": [
      { "text": "Volver al menú de Amor Propio", "next": "amorPropio_3" },
      { "text": "Volver al menú principal", "next": "start" }
    ],
    "type": "options"
  },
  
  // --- NODO "PRONTO" ---
  "pronto": {
    "text": "¡Uy! Esta sección está en el horno 🧑‍🍳, ¡pronto estará lista! ¿Volvemos al menú por ahora?",
    "options": [
      { "text": "Volver al menú", "next": "start" }
    ],
    "type": "options"
  }
});

