//南与野駅西口から大泉院通り
const timetable1 = {
weekday: [
"06:47",
"07:04", "07:10", "07:17", "07:30", "07:50",
"08:05", "08:20", "08:35", "08:50",
"09:00", "09:07", "09:30", "09:50",
"10:05", "10:20", "10:35",
"11:00", "11:30",
"12:00", "12:30",
"13:00", "13:30",
"14:00", "14:30",
"15:05", "15:35",
"16:05", "16:20", "16:25", "16:42",
"17:02", "17:27", "17:52",
"18:07", "18:17", "18:42",
"19:05", "19:25", "19:45",
"20:05", "20:45",
"21:25"
],
};
//南与野駅北入り口から大泉院通り
const timetable2 = {
weekday: [
"06:04", "06:29", "06:54",
"07:14", "07:31", "07:48",
"08:04", "08:12", "08:18", "08:24", "08:30", "08:36", "08:42", "08:50", "08:58",
"09:06", "09:14", "09:22", "09:29", "09:37", "09:44", "09:51", "09:58",
"10:05", "10:12", "10:19", "10:26", "10:34", "10:44", "10:54",
"11:04", "11:14", "11:24", "11:34", "11:44", "11:54",
"12:04", "12:14", "12:24", "12:34", "12:44", "12:54",
"13:04", "13:14", "13:24", "13:34", "13:44", "13:54",
"14:04", "14:14", "14:24", "14:34", "14:44", "14:54",
"15:04", "15:14", "15:24", "15:34", "15:44", "15:54",
"16:04", "16:14", "16:24", "16:33", "16:42", "16:51",
"17:00", "17:09", "17:18", "17:27", "17:36", "17:45", "17:54",
"18:03", "18:12", "18:20", "18:28", "18:36", "18:44", "18:52",
"19:00", "19:08", "19:16", "19:24", "19:32", "19:40", "19:48", "19:56",
"20:06", "20:16", "20:28", "20:40", "20:52",
"21:04", "21:16", "21:30", "21:49",
"22:08", "22:26", "22:46"
],
};
//大泉院通りから南与野駅西口
const timetable3 = {
weekday: [
"06:36", "06:46", "06:53",
"07:10", "07:23", "07:49",
"08:07", "08:17", "08:33", "08:35", "08:49",
"09:04", "09:24", "09:37", "09:57",
"10:12", "10:13", "10:34",
"11:04", "11:34",
"12:04", "12:34",
"13:04", "13:34",
"14:04", "14:34",
"15:04", "15:34", "15:59",
"16:19", "16:24", "16:40",
"17:02", "17:28", "17:44", "17:52",
"18:16", "18:40",
"19:04", "19:27", "19:40",
"20:27",
"21:10"
],
};
//大泉院通りから南与野駅北入り口
const timetable4 = {
weekday: [
"05:41",
"06:06", "06:31", "06:51",
"07:06", "07:21", "07:37", "07:52",
"08:08", "08:24", "08:40", "08:56",
"09:12", "09:29", "09:45",
"10:01", "10:21", "10:41",
"11:01", "11:21", "11:41",
"12:01", "12:21",
"13:01", "13:21", "13:41",
"14:01", "14:21", "14:37", "14:43",
"15:01", "15:21", "15:41",
"16:01", "16:16", "16:28", "16:35", "16:51",
"17:07", "17:27", "17:47",
"18:03", "18:19", "18:37", "18:53",
"19:09", "19:25", "19:43",
"20:06", "20:30", "20:54",
"21:27",
"22:04"
],
};
function updateBusInfo() {
const now = new Date();
const day = now.getDay(); // 0:日, 6:土
const currentMinutes = now.getHours() * 60 + now.getMinutes();

let dayType = "weekday";
let label = "平日ダイヤ";

if (day === 0) {
dayType = "holiday";
label = "日曜・祝日ダイヤ";
} else if (day === 6) {
dayType = "saturday";
label = "土曜ダイヤ";
}

const schedules = [timetable1, timetable2, timetable3, timetable4].map(
  (timetable) => timetable[dayType]
);

document.querySelectorAll(".day-type").forEach((element) => {
  element.textContent = label;
});

function getUpcomingBuses(schedule, currentMinutes) {
return schedule
.map((timeStr) => {
const [h, m] = timeStr.split(":").map(Number);
return { timeStr, totalMinutes: h * 60 + m };
})
.filter((bus) => bus.totalMinutes >= currentMinutes);
}

const upcomingBuses = schedules.map((schedule) =>
  getUpcomingBuses(schedule, currentMinutes)
);

function renderBusStatus(upcoming, currentMinutes, cardNumber) {
const countdownEl = document.getElementById(`countdown${cardNumber}`);
const nextTimeEl = document.getElementById(`next-time${cardNumber}`);
const followingEl = document.getElementById(`following${cardNumber}`);

if (upcoming.length > 0) {
const nextBus = upcoming[0];
const diff = nextBus.totalMinutes - currentMinutes;
countdownEl.textContent = diff === 0 ? "まもなく" : `あと ${diff}分`;
nextTimeEl.textContent = `次のバス: ${nextBus.timeStr}`;

if (upcoming.length > 1) {
followingEl.innerHTML = `その次: <span>${upcoming[1].timeStr}</span>`;
} else {
followingEl.textContent = "これが最終バスです";
}
} else {
countdownEl.textContent = "運行終了";
nextTimeEl.textContent = "本日のバスは終了しました";
followingEl.textContent = "";
}
}

upcomingBuses.forEach((upcoming, index) => {
  renderBusStatus(upcoming, currentMinutes, index + 1);
});
}

updateBusInfo();
setInterval(updateBusInfo, 10000); // 10秒ごとに自動更新