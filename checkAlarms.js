const inputForm = document.querySelector("form");
const sectionAlarms = document.querySelector(".alarms");
const alarms = {}; // Almacena {AlarmaHH_MM: [HH, MM]}

// NOTA: Reemplaza esto con la URL o ruta a tu archivo MP3
const ALARM_SOUND_PATH = "alarm.mp3";

/**
 * Agrega ceros iniciales a un número si es menor que 10.
 * @param {number|string} number
 * @returns {string} Número formateado con dos dígitos.
 */
function addZeros(number) {
  return number.toString().padStart(2, "0");
}

/**
 * Intenta reproducir el sonido de la alarma y maneja errores de autoplay.
 */
function playAlarmSound() {
  // Creamos un nuevo objeto Audio en cada reproducción para asegurar que suena
  const audio = new Audio(ALARM_SOUND_PATH);

  // Usamos .play() que devuelve una Promesa y la manejamos con .catch()
  audio.play().catch((error) => {
    // Esto generalmente ocurre si el usuario no ha interactuado previamente con la página
    console.warn(
      "🚫 Advertencia de audio: El navegador bloqueó la reproducción automática. Se requiere interacción del usuario."
    );
    console.error(error);
  });
}

function addAlarm(event) {
  event.preventDefault();

  // NOTA: Esta línea selecciona todos los inputs del documento,
  // lo que podría ser problemático si tienes otros inputs fuera del form.
  // Es mejor usar: const inputs = inputForm.querySelectorAll('input[type="number"]');
  const inputs = document.querySelectorAll("input");
  const time = [];

  for (const input of inputs) {
    // Convertimos a string y aseguramos dos dígitos
    const value = addZeros(input.value);
    time.push(value);
  }

  // Las claves se basan en strings (ej: "19", "24")
  const propertyName = `Alarma${time[0]}_${time[1]}`;

  // Esta alarma existe? -> Si no existe, continuar
  if (!Object.keys(alarms).includes(propertyName)) {
    // Almacenamos los valores como números enteros [19, 24] para una comparación precisa
    alarms[propertyName] = time.map((t) => parseInt(t));

    const article = document.createElement("article");
    article.innerHTML = createArticle(propertyName);
    sectionAlarms.appendChild(article);
  }

  inputForm.reset();
}

/**
 * Genera el HTML para mostrar una alarma individual.
 * @param {string} propertyName
 * @returns {string} HTML del artículo de la alarma.
 */
function createArticle(propertyName) {
  // Aseguramos que los valores se muestren como strings formateados
  const hora = addZeros(alarms[propertyName][0]);
  const minuto = addZeros(alarms[propertyName][1]);

  return `${hora}:${minuto}
<label>
  ON
  <input type="checkbox" checked/>
</label>
<button>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="icon icon-tabler icons-tabler-outline icon-tabler-trash-x"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M4 7h16" />
    <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
    <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
    <path d="M10 12l4 4m0 -4l-4 4" />
  </svg>
</button>`;
}

/**
 * Comprueba la hora actual contra todas las alarmas almacenadas.
 */
function checkAlarm() {
  console.log(
    "Entro en la función de chequeo de alarma - [Chequeando cada minuto]"
  );

  const actualDate = new Date();
  const actualHour = actualDate.getHours();
  const actualMin = actualDate.getMinutes();

  Object.entries(alarms).forEach(([key, value]) => {
    // Los valores en 'alarms' son números enteros
    const [alarmHour, alarmMin] = value;

    // Comparación entre números enteros
    if (actualHour === alarmHour && actualMin === alarmMin) {
      console.log(`¡Alarma detectada! 🔔`);
      console.log(
        `Propiedad: ${key} activada a las ${addZeros(alarmHour)}:${addZeros(
          alarmMin
        )}`
      );

      // Reproducir sonido al coincidir la hora
      playAlarmSound();
    }
  });
}

// Configuración de Event Listeners
inputForm.addEventListener("submit", addAlarm);

// ------------------------------------------------------------------
// INICIO DEL BUCLE DE CHEQUEO
// ------------------------------------------------------------------

// El temporizador llama a la función checkAlarm cada 60,000 milisegundos (1 minuto).
// Si quieres que compruebe cada 5 segundos para pruebas, usa 5000.
const intervalId = setInterval(checkAlarm, 60 * 1000);

// Ejemplo para ver que el temporizador está funcionando cada minuto
setInterval(() => {
  console.log(alarms);
}, 60 * 1000);

// NOTA: Es importante llamar a clearInterval(intervalId) si necesitas detener el chequeo.
