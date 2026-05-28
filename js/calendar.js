// calendar.js — Renders September 2025 calendar

(function () {
  const calBody = document.getElementById('calBody');
  if (!calBody) return;

  // September 2025 starts on Monday (day index 0)
  // Days in September: 30
  const BIRTHDAY = 27; // 27th September
  const totalDays = 30;
  const startDay = 0; // Monday = 0

  let cells = [];
  // Empty cells before 1st
  for (let i = 0; i < startDay; i++) cells.push('');
  // Fill days
  for (let d = 1; d <= totalDays; d++) cells.push(d);
  // Pad to complete last row
  while (cells.length % 7 !== 0) cells.push('');

  let html = '';
  for (let i = 0; i < cells.length; i += 7) {
    html += '<tr>';
    for (let j = i; j < i + 7; j++) {
      const day = cells[j];
      if (!day) {
        html += '<td class="empty"></td>';
      } else if (day === BIRTHDAY) {
        html += `<td class="birthday-day" title="🎂 Birthday!">${day}</td>`;
      } else {
        html += `<td>${day}</td>`;
      }
    }
    html += '</tr>';
  }
  calBody.innerHTML = html;
})();
