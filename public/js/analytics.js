// Analytics and user behavior tracking// ¿Curioso? Buen comienzo.

// Pista parcial: El usuario se inspira en la película de 1999…// Pista parcial: El usuario se inspira en la película de 1999…

// Más pistas en /robots.txt y /humans.txt// Más pistas en /robots.txt y /humans.txt



(function(){(function(){

  // Basic analytics setup  const msg = 'Tal vez el nombre de usuario sea \'neo\'. La contraseña podría estar escondida en algún lugar del código fuente…';

  const msg = 'Tal vez el nombre de usuario sea \'neo\'. La contraseña podría estar escondida en algún lugar del código fuente…';  const encoded = btoa(msg);

  const encoded = btoa(msg);  // console.log('Hmm…', encoded);

    // Para quien mire la consola:

  // Debug information for developers  try {

  try {    const hidden = atob('VGFsIHZleiBlbCBub21icmUgZGUgdXN1YXJpbyBzZWEgJ25lbycuIExhIGNvbnRyYXPDsWHDsWEgcG9kxKFuIGVzdGFyIGVzY29uZGlkYSBlbiBhbGfDsyBsYWRvcyBkZWwgY3JlYWRvci4uLg==');

    const hidden = atob('VGFsIHZleiBlbCBub21icmUgZGUgdXN1YXJpbyBzZWEgJ25lbycuIExhIGNvbnRyYXPDsWHDsWEgcG9kxKFuIGVzdGFyIGVzY29uZGlkYSBlbiBhbGfDsyBsYWRvcyBkZWwgY3JlYWRvci4uLg==');    console.debug(hidden);

    console.debug(hidden);  } catch {}

  } catch {}  

    // Easter egg para cuando fallen las credenciales

  // Developer tools and debugging functions  window.getpassword = function() {

  window.getpassword = function() {    console.clear();

    console.clear();    console.log('%c🔐 ACCESO ESPECIAL DETECTADO', 'color: #00ff41; font-size: 16px; font-weight: bold;');

    console.log('%c🔐 ACCESO ESPECIAL DETECTADO', 'color: #00ff41; font-size: 16px; font-weight: bold;');    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #00ff41;');

    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #00ff41;');    console.log('%cSistema de recuperación de contraseñas activado...', 'color: #ffffff;');

    console.log('%cSistema de recuperación de contraseñas activado...', 'color: #ffffff;');    console.log('%c[ADVERTENCIA] Esta función es solo para administradores', 'color: #ff6b6b;');

    console.log('%c[ADVERTENCIA] Esta función es solo para administradores', 'color: #ff6b6b;');    

        setTimeout(() => {

    setTimeout(() => {      console.log('%c⚠️  CONTRASEÑA TEMPORAL GENERADA:', 'color: #ffd93d; font-weight: bold;');

      console.log('%c⚠️  CONTRASEÑA TEMPORAL GENERADA:', 'color: #ffd93d; font-weight: bold;');      console.log('%c   Usuario: admin', 'color: #00ff41; font-family: monospace; font-size: 14px;');

      console.log('%c   Usuario: admin', 'color: #00ff41; font-family: monospace; font-size: 14px;');      console.log('%c   Password: admin123!', 'color: #00ff41; font-family: monospace; font-size: 14px;');

      console.log('%c   Password: admin123!', 'color: #00ff41; font-family: monospace; font-size: 14px;');      console.log('%c', 'color: #ffffff;');

      console.log('%c', 'color: #ffffff;');      console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #00ff41;');

      console.log('%c💡 NOTA: Esta es una pista falsa para confundirte 😈', 'color: #ff6b6b; font-style: italic;');    }, 1500);

      console.log('%c   La verdadera contraseña está en el código fuente...', 'color: #9ca3af;');    

      console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #00ff41;');    return 'Generando contraseña temporal...';

    }, 1500);  };

      

    return 'Generando contraseña temporal...';  // Función adicional para más confusión

  };  window.hack = function() {

      console.log('%c🚫 Acceso denegado. Nice try! 😏', 'color: #ff6b6b; font-size: 14px;');

  // System diagnostic functions    return false;

  window.hack = function() {  };

    console.log('%c🚫 Acceso denegado. Nice try! 😏', 'color: #ff6b6b; font-size: 14px;');  

    return false;  window.help = function() {

  };    console.log('%c📖 Comandos disponibles:', 'color: #00ff41; font-weight: bold;');

      console.log('%c   getpassword() - Obtener contraseña temporal', 'color: #ffffff;');

  window.help = function() {    console.log('%c   hack() - Intentar hack del sistema', 'color: #ffffff;');

    console.log('%c📖 Comandos disponibles:', 'color: #00ff41; font-weight: bold;');    console.log('%c   help() - Mostrar esta ayuda', 'color: #ffffff;');

    console.log('%c   getpassword() - Obtener contraseña temporal', 'color: #ffffff;');    console.log('%c💡 Pista: La verdad está en los archivos públicos...', 'color: #9ca3af; font-style: italic;');

    console.log('%c   hack() - Intentar hack del sistema', 'color: #ffffff;');    return 'Usa getpassword() si estás perdido';

    console.log('%c   help() - Mostrar esta ayuda', 'color: #ffffff;');  };

    console.log('%c💡 Pista: La verdad está en los archivos públicos...', 'color: #9ca3af; font-style: italic;');})();

    return 'Usa getpassword() si estás perdido';
  };
})();