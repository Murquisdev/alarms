const inputForm = document.querySelector("form");
const sectionAlarms = document.querySelector(".alarms");
const alarms = {};

function addAlarm(event) {
  event.preventDefault();

  const inputs = document.querySelectorAll("input");
  const time = [];

  for (const input of inputs) {
    time.push(input.value);
  }

  const newIndex = Object.keys(alarms).length + 1;
  const propertyName = `Alarma${newIndex}`;
  alarms[propertyName] = time;

  const article = document.createElement("article");
  article.innerHTML = `${alarms[propertyName][0]} : ${alarms[propertyName][1]}`;
  sectionAlarms.appendChild(article);

  inputForm.reset();
}

inputForm.addEventListener("submit", addAlarm);
