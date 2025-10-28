const inputForm = document.querySelector("form");
const sectionAlarms = document.querySelector(".alarms");
const alarms = {};

function addAlarm(event) {
  event.preventDefault();

  const inputs = document.querySelectorAll(".alarmTime");
  const time = [];
  console.log(inputs);
  for (const input of inputs) {
    console.log(input.value, parseInt(input.value));

    time.push(parseInt(input.value));
  }

  const propertyName = `Alarma${addZeros(time[0])}_${addZeros(time[1])}`;

  // This alarm exist? -> If not exist continue
  if (!Object.keys(alarms).includes(propertyName)) {
    alarms[propertyName] = time;
    const article = document.createElement("article");
    article.innerHTML = createArticle(propertyName);
    sectionAlarms.appendChild(article);
  }

  inputForm.reset();
}

inputForm.addEventListener("submit", addAlarm);

function addZeros(number) {
  return number.toString().padStart(2, "0");
}

function createArticle(propertyName) {
  const hours = addZeros(alarms[propertyName][0]);
  const mins = addZeros(alarms[propertyName][1]);
  return `${hours}:${mins}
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

function checkAlarm() {
  const actualDate = new Date();
  const actualHour = actualDate.getHours();
  const actualMin = actualDate.getMinutes();

  Object.entries(alarms).forEach(([key, value]) => {
    const [alarmHour, alarmMin] = value;

    if (actualHour === alarmHour && actualMin === alarmMin) {
      console.log(`¡Alarma detectada! 🔔`);
      console.log(`Propiedad: ${key} activada a las ${alarmHour}:${alarmMin}`);
    } else console.log("no");
  });
}

setInterval(checkAlarm, 10 * 1000);
