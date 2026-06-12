let projects = [
  { name: "创维全球", color: "#7259d6" },
  { name: "METZ 全球", color: "#e37b59" },
  { name: "METZ 波兰", color: "#42a994" },
  { name: "coocaa", color: "#589bd6" },
  { name: "内部事务", color: "#d79a42" },
];

const quadrantMeta = {
  q1: { title: "重要且紧急", caption: "优先处理", color: "#da665d" },
  q2: { title: "重要不紧急", caption: "计划推进", color: "#745bd6" },
  q3: { title: "紧急不重要", caption: "快速完成", color: "#d88432" },
  q4: { title: "不重要不紧急", caption: "有空再做", color: "#329d87" },
};

const today = new Date();
const toISO = (date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};
const offsetDate = (days) => {
  const date = new Date(today);
  date.setDate(date.getDate() + days);
  return toISO(date);
};

let tasks = [
  { id: 1, title: "完成 5 月社媒复盘报告", description: "整理核心数据与竞品亮点，今天提交初稿。", project: "创维全球", date: offsetDate(0), quadrant: "q1", done: false, subtasks: [{ text: "整理粉丝增长数据", done: true }, { text: "补充竞品内容分析", done: true }, { text: "完成总结与建议", done: false }] },
  { id: 2, title: "确认 METZ 六月内容主题", description: "确定月度传播主线与栏目占比。", project: "METZ 全球", date: offsetDate(0), quadrant: "q2", done: false, subtasks: [{ text: "收集团队创意", done: true }, { text: "完成排期草案", done: false }] },
  { id: 3, title: "回复波兰地区翻译反馈", description: "确认两条社媒文案的本地化表达。", project: "METZ 波兰", date: offsetDate(0), quadrant: "q3", done: false, subtasks: [] },
  { id: 4, title: "整理创意素材归档规则", description: "统一文件命名与素材分类方法。", project: "内部事务", date: offsetDate(2), quadrant: "q4", done: false, subtasks: [{ text: "建立文件夹模板", done: false }, { text: "确认命名规范", done: false }] },
  { id: 5, title: "coocaa 下半月排期确认", description: "与团队确认发布时间和重点内容。", project: "coocaa", date: offsetDate(1), quadrant: "q1", done: false, subtasks: [] },
  { id: 6, title: "更新产品信息清单", description: "补齐最新培训资料中的产品卖点。", project: "创维全球", date: offsetDate(0), quadrant: "q2", done: true, subtasks: [{ text: "核对型号", done: true }, { text: "补充核心卖点", done: true }] },
  { id: 7, title: "收集下周创意参考", description: "整理适合各账号使用的视觉参考。", project: "METZ 全球", date: offsetDate(4), quadrant: "q4", done: false, subtasks: [] },
  { id: 8, title: "发送今日素材给客户", description: "检查最终尺寸和文案后发送。", project: "创维全球", date: offsetDate(0), quadrant: "q3", done: true, subtasks: [] },
  { id: 9, title: "准备下周客户会议材料", description: "整理重点问题和待确认事项。", project: "创维全球", date: offsetDate(8), quadrant: "q2", done: false, subtasks: [] },
  { id: 10, title: "完成下半月创意排期", description: "确认社媒主题与设计需求。", project: "METZ 全球", date: offsetDate(12), quadrant: "q2", done: false, subtasks: [] },
  { id: 11, title: "规划下个月内容栏目", description: "建立可持续更新的栏目框架。", project: "coocaa", date: offsetDate(28), quadrant: "q2", done: false, subtasks: [] },
];
Object.assign(tasks.find((task) => task.id === 1), { startTime: "09:00", endTime: "10:30" });
Object.assign(tasks.find((task) => task.id === 2), { startTime: "14:00", endTime: "15:30" });
Object.assign(tasks.find((task) => task.id === 4), { startTime: "10:00", endTime: "11:00" });
Object.assign(tasks.find((task) => task.id === 5), { startTime: "15:00", endTime: "16:00" });
Object.assign(tasks.find((task) => task.id === 9), { startTime: "11:00", endTime: "12:30" });

let ideas = [
  { id: 101, title: "把电视产品做成房间性格测试", content: "用户选择喜欢的空间、颜色和周末活动，最后匹配一款电视和一个居家场景。", project: "创维全球", created: offsetDate(-2), featured: true },
  { id: 102, title: "德国品牌的声音档案", content: "收集制造、按键、开机等产品声音，做成强调工艺感的短视频系列。", project: "METZ 全球", created: offsetDate(-1), featured: true },
  { id: 103, title: "波兰家庭客厅观察", content: "从真实客厅布置切入，聊电视如何融入当地家庭的日常生活。", project: "METZ 波兰", created: offsetDate(0), featured: true },
  { id: 104, title: "每周一个轻松的小问题", content: "用非常简单的互动问题维持评论区活跃，例如：你会先选电影还是零食？", project: "coocaa", created: offsetDate(0) },
  { id: 105, title: "灵感素材命名规则", content: "给每一份灵感标记来源、项目与可应用的内容类型，方便之后找回来。", project: "内部事务", created: offsetDate(-4) },
];

const state = { selectedDate: toISO(today), project: "all", status: "all", quadrant: "all", search: "", nav: "today", period: "all", plannerStatus: "all", ideaProject: "all", scheduleView: "week", showCompleted: true, filtersOpen: false };
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const formatCN = (iso, compact = false) => {
  const date = new Date(`${iso}T00:00:00`);
  return compact ? `${date.getMonth() + 1}月${date.getDate()}日` : `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 · 星期${"日一二三四五六"[date.getDay()]}`;
};
const getQuadrant = (important, urgent) => important && urgent ? "q1" : important ? "q2" : urgent ? "q3" : "q4";
const isToday = (iso) => iso === toISO(today);

function init() {
  fillProjectOptions();
  bindEvents();
  render();
}

function fillProjectOptions() {
  const options = projects.map((p) => `<option value="${p.name}">${p.name}</option>`).join("");
  const currentFilter = $("#projectFilter").value || "all";
  $("#projectFilter").innerHTML = `<option value="all">全部项目</option>${options}`;
  $("#projectFilter").value = projects.some((p) => p.name === currentFilter) ? currentFilter : "all";
  $("#taskProject").innerHTML = options;
  $("#ideaProject").innerHTML = options;
}

function visibleTasks() {
  return tasks.filter((task) => {
    const navMatch = state.nav === "all" || (state.nav === "completed" ? task.done : task.date === state.selectedDate);
    const completedMatch = state.status === "done" || state.showCompleted || !task.done;
    return navMatch && completedMatch &&
      (state.project === "all" || task.project === state.project) &&
      (state.status === "all" || (state.status === "done" ? task.done : !task.done)) &&
      (state.quadrant === "all" || task.quadrant === state.quadrant) &&
      task.title.toLowerCase().includes(state.search.toLowerCase());
  });
}

function render() {
  renderPageMode();
  renderHeader();
  renderProjects();
  renderMetrics();
  renderQuadrants();
  renderSchedule();
  renderPlanner();
  renderIdeas();
  renderCalendar();
  renderFilterCount();
}

function renderHeader() {
  const hour = new Date().getHours();
  $("#greetingText").textContent = hour < 12 ? "上午好" : hour < 18 ? "下午好" : "晚上好";
  $("#headerDate").textContent = `${today.getMonth() + 1}月${today.getDate()}日 · 星期${"日一二三四五六"[today.getDay()]}`;
  $("#todayBadge").textContent = tasks.filter((t) => isToday(t.date) && !t.done).length;
  $("#ideaBadge").textContent = ideas.length;
  $("#searchInput").placeholder = state.nav === "ideas" ? "搜索灵感..." : state.nav === "schedule" ? "搜索日程..." : "搜索事项...";
}

function renderProjects() {
  $("#projectList").innerHTML = projects.map((project) => {
    const count = state.nav === "ideas" ? ideas.filter((idea) => idea.project === project.name).length : tasks.filter((t) => t.project === project.name && !t.done).length;
    const activeProject = state.nav === "ideas" ? state.ideaProject : state.project;
    return `<button class="project-item ${activeProject === project.name ? "active" : ""}" data-project="${project.name}">
      <span class="project-dot" style="background:${project.color}"></span><span>${project.name}</span><b>${count}</b><span class="project-edit" data-edit-project="${project.name}" aria-label="编辑${project.name}">•••</span>
    </button>`;
  }).join("");
}

function renderPageMode() {
  const isIdeas = state.nav === "ideas";
  const isPlanner = state.nav === "all";
  const isSchedule = state.nav === "schedule";
  $("#pageToolbar").style.display = state.nav === "today" ? "grid" : "none";
  $("#addTaskButton").style.display = ["today", "all"].includes(state.nav) ? "grid" : "none";
  $("#filterPanel").classList.toggle("open", state.nav === "today" && state.filtersOpen);
  $("#filterToggle").style.display = state.nav === "today" ? "inline-flex" : "none";
  $(".topbar-task-actions").style.display = ["today", "all"].includes(state.nav) ? "flex" : "none";
  $("#quadrantGrid").style.display = state.nav === "today" ? "grid" : "none";
  $("#plannerView").classList.toggle("active", isPlanner);
  $("#ideasView").classList.toggle("active", isIdeas);
  $("#scheduleView").classList.toggle("active", isSchedule);
  $(".calendar-section").style.display = isIdeas ? "none" : "block";
  $("#addTaskButton strong").textContent = state.nav === "today" ? "添加待办" : "添加事项";
}

function scheduleRange() {
  const selected = new Date(`${state.selectedDate}T00:00:00`);
  if (state.scheduleView === "day") return [selected];
  if (state.scheduleView === "week") {
    const monday = new Date(selected);
    monday.setDate(selected.getDate() - ((selected.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, index) => { const date = new Date(monday); date.setDate(monday.getDate() + index); return date; });
  }
  const first = new Date(selected.getFullYear(), selected.getMonth(), 1);
  const start = new Date(first);
  start.setDate(1 - ((first.getDay() + 6) % 7));
  return Array.from({ length: 42 }, (_, index) => { const date = new Date(start); date.setDate(start.getDate() + index); return date; });
}

function scheduleTaskMarkup(task, compact = false, position = "") {
  const project = projects.find((item) => item.name === task.project);
  return `<button class="schedule-event ${compact ? "compact" : ""} ${position ? "positioned" : ""} ${task.done ? "done" : ""}" draggable="true" data-schedule-task="${task.id}" style="--event-color:${project?.color || "#7259d6"};${position}">
    <strong>${escapeHtml(task.title)}</strong><span>${task.startTime ? `${task.startTime}–${task.endTime || ""}` : "待安排时间"}</span>
  </button>`;
}

function scheduleRangeText(dates) {
  const first = dates[0];
  const last = dates[dates.length - 1];
  const selected = new Date(`${state.selectedDate}T00:00:00`);
  if (state.scheduleView === "month") return `${selected.getFullYear()}年${selected.getMonth() + 1}月`;
  if (state.scheduleView === "day") return `${first.getMonth() + 1}月${first.getDate()}日 · ${"日一二三四五六"[first.getDay()]}`;
  return `${first.getMonth() + 1}月${first.getDate()}日 – ${last.getMonth() + 1}月${last.getDate()}日`;
}

function scheduleTasks() {
  return tasks.filter((task) =>
    (state.project === "all" || task.project === state.project) &&
    task.title.toLowerCase().includes(state.search.toLowerCase())
  );
}

function renderSchedule() {
  if (state.nav !== "schedule") return;
  $$("#scheduleViewTabs button").forEach((button) => button.classList.toggle("active", button.dataset.scheduleView === state.scheduleView));
  const scopedTasks = scheduleTasks();
  const unscheduled = scopedTasks.filter((task) => !task.startTime && !task.done);
  $("#unscheduledCount").textContent = unscheduled.length;
  $("#unscheduledList").innerHTML = unscheduled.length ? unscheduled.map((task) => scheduleTaskMarkup(task, true)).join("") : `<div class="schedule-empty">所有事项都已安排</div>`;
  const dates = scheduleRange();
  $("#scheduleRangeLabel").textContent = scheduleRangeText(dates);
  if (state.scheduleView === "month") renderScheduleMonth(dates, scopedTasks);
  else renderScheduleTimeGrid(dates, scopedTasks);
  bindScheduleDrag();
}

function renderScheduleMonth(dates, scopedTasks) {
  const selectedMonth = new Date(`${state.selectedDate}T00:00:00`).getMonth();
  $("#scheduleCanvas").innerHTML = `<div class="month-schedule"><div class="schedule-weekdays">${["一","二","三","四","五","六","日"].map((day)=>`<span>${day}</span>`).join("")}</div><div class="month-grid">${dates.map((date) => {
    const iso = toISO(date);
    const items = scopedTasks.filter((task) => task.date === iso && task.startTime);
    return `<div class="month-cell ${date.getMonth() !== selectedMonth ? "outside" : ""} ${isToday(iso) ? "today" : ""}" data-schedule-date="${iso}" data-schedule-time="09:00"><strong>${date.getDate()}</strong><div>${items.slice(0,3).map((task)=>scheduleTaskMarkup(task,true)).join("")}${items.length>3?`<span class="more-events">+${items.length-3} 项</span>`:""}</div></div>`;
  }).join("")}</div></div>`;
}

function renderScheduleTimeGrid(dates, scopedTasks) {
  const startHour = 8;
  const endHour = 20;
  const rowHeight = 64;
  const hours = Array.from({ length: endHour - startHour + 1 }, (_, index) => `${String(startHour + index).padStart(2,"0")}:00`);
  const toMinutes = (value) => {
    const [hour, minute] = value.split(":").map(Number);
    return hour * 60 + minute;
  };
  const lanes = dates.map((date) => {
    const iso = toISO(date);
    const events = scopedTasks.filter((task) => task.date === iso && task.startTime);
    const slots = Array.from({ length: (endHour - startHour) * 2 }, (_, index) => {
      const minutes = startHour * 60 + index * 30;
      const time = `${String(Math.floor(minutes / 60)).padStart(2,"0")}:${String(minutes % 60).padStart(2,"0")}`;
      return `<div class="schedule-drop-slot" data-schedule-date="${iso}" data-schedule-time="${time}" style="top:${index * rowHeight / 2}px;height:${rowHeight / 2}px"></div>`;
    }).join("");
    const eventMarkup = events.map((task) => {
      const start = Math.max(toMinutes(task.startTime), startHour * 60);
      const end = Math.max(toMinutes(task.endTime || task.startTime) || start + 60, start + 30);
      const top = (start - startHour * 60) / 60 * rowHeight + 5;
      const height = Math.max((end - start) / 60 * rowHeight - 10, 42);
      return scheduleTaskMarkup(task, false, `top:${top}px;height:${height}px`);
    }).join("");
    return `<div class="schedule-day-lane">${slots}${eventMarkup}</div>`;
  }).join("");
  $("#scheduleCanvas").innerHTML = `<div class="time-schedule" style="--day-count:${dates.length};--schedule-height:${(endHour-startHour)*rowHeight}px;--row-height:${rowHeight}px">
    <div class="time-corner"></div>
    <div class="schedule-day-headings">${dates.map((date)=>`<div class="day-heading ${isToday(toISO(date))?"today":""}"><span>${"日一二三四五六"[date.getDay()]}</span><strong>${date.getDate()}</strong></div>`).join("")}</div>
    <div class="time-labels">${hours.slice(0,-1).map((hour)=>`<span>${hour}</span>`).join("")}</div>
    <div class="schedule-lanes">${lanes}</div>
  </div>`;
}

function bindScheduleDrag() {
  $$("[data-schedule-task]").forEach((item) => {
    item.addEventListener("dragstart", (event) => { event.dataTransfer.setData("text/plain", item.dataset.scheduleTask); item.classList.add("dragging"); });
    item.addEventListener("dragend", () => item.classList.remove("dragging"));
    item.addEventListener("click", () => openDrawer(Number(item.dataset.scheduleTask)));
  });
  $$("[data-schedule-date]").forEach((slot) => {
    slot.addEventListener("dragover", (event) => { event.preventDefault(); slot.classList.add("drag-over"); });
    slot.addEventListener("dragleave", () => slot.classList.remove("drag-over"));
    slot.addEventListener("drop", (event) => {
      event.preventDefault(); slot.classList.remove("drag-over");
      const task = tasks.find((item) => item.id === Number(event.dataTransfer.getData("text/plain")));
      if (!task) return;
      task.date = slot.dataset.scheduleDate;
      task.startTime = slot.dataset.scheduleTime;
      const end = Number(task.startTime.slice(0,2)) + 1;
      task.endTime = `${String(Math.min(end,23)).padStart(2,"0")}:${task.startTime.slice(3)}`;
      showToast(`已安排到 ${formatCN(task.date,true)} ${task.startTime}`);
      render();
    });
  });
}

function dateAtStart(date) { return new Date(date.getFullYear(), date.getMonth(), date.getDate()); }
function periodRange(period) {
  const base = dateAtStart(today);
  if (period === "tomorrow") {
    const tomorrow = new Date(base); tomorrow.setDate(base.getDate() + 1);
    return [tomorrow, tomorrow];
  }
  if (period === "nextWeek") {
    const start = new Date(base); start.setDate(base.getDate() + (8 - (base.getDay() || 7)));
    const end = new Date(start); end.setDate(start.getDate() + 6);
    return [start, end];
  }
  if (period === "thisMonth") return [new Date(base.getFullYear(), base.getMonth(), 1), new Date(base.getFullYear(), base.getMonth() + 1, 0)];
  if (period === "nextMonth") return [new Date(base.getFullYear(), base.getMonth() + 1, 1), new Date(base.getFullYear(), base.getMonth() + 2, 0)];
  return [null, null];
}

function plannerTasks() {
  const [start, end] = periodRange(state.period);
  return tasks.filter((task) => {
    const date = new Date(`${task.date}T00:00:00`);
    const completedMatch = state.plannerStatus === "done" ? task.done : state.plannerStatus === "open" ? !task.done : true;
    return completedMatch &&
      (!start || (date >= start && date <= end)) &&
      (state.project === "all" || task.project === state.project) &&
      (state.status === "all" || (state.status === "done" ? task.done : !task.done)) &&
      (state.quadrant === "all" || task.quadrant === state.quadrant) &&
      task.title.toLowerCase().includes(state.search.toLowerCase());
  }).sort((a,b) => (a.date || "9999").localeCompare(b.date || "9999"));
}

function renderPlanner() {
  if (state.nav !== "all") return;
  $$("#periodTabs button").forEach((button) => button.classList.toggle("active", button.dataset.period === state.period));
  $$("#plannerStatusTabs button").forEach((button) => button.classList.toggle("active", button.dataset.plannerStatus === state.plannerStatus));
  $("#plannerOpenCount").textContent = tasks.filter((task) => !task.done).length;
  $("#plannerDoneCount").textContent = tasks.filter((task) => task.done).length;
  const list = plannerTasks();
  const groups = Object.groupBy ? Object.groupBy(list, (t) => t.date || "undated") : list.reduce((all,t)=>((all[t.date || "undated"]??=[]).push(t),all),{});
  $("#timelineList").innerHTML = Object.keys(groups).length ? Object.entries(groups).map(([date, items]) => `<article class="timeline-group ${date === state.selectedDate ? "selected" : ""}" ${date === "undated" ? "" : `data-timeline-group-date="${date}"`}><button class="timeline-date" ${date === "undated" ? "" : `data-timeline-date="${date}"`}><strong>${date === "undated" ? "未设置日期" : formatCN(date,true)}</strong><span>${date === "undated" ? "稍后安排" : formatCN(date).split("·")[1]?.trim() || ""}</span></button><div class="timeline-tasks">${items.map((task)=>{const p=projects.find(x=>x.name===task.project);return `<div class="timeline-task ${task.done?"done":""}" data-timeline-task="${task.id}"><span class="project-dot" style="background:${p.color}"></span><div><strong>${escapeHtml(task.title)}</strong><span>${task.project} · ${quadrantMeta[task.quadrant].title}</span></div><span class="date-chip">${task.done?"已完成":"待完成"}</span><i class="ph ph-caret-right"></i></div>`}).join("")}</div></article>`).join("") : `<div class="empty-state"><div><i class="ph ph-tray"></i>这个时间范围内暂无事项</div></div>`;
}

function visibleIdeas() {
  return ideas
    .filter((idea) => (state.ideaProject === "all" || idea.project === state.ideaProject) && `${idea.title}${idea.content}`.toLowerCase().includes(state.search.toLowerCase()))
    .sort((a, b) => b.created.localeCompare(a.created));
}

function renderIdeas() {
  if (state.nav !== "ideas") return;
  $("#ideaProjectTabs").innerHTML = `<button class="idea-project-tab ${state.ideaProject==="all"?"active":""}" data-idea-project="all">全部灵感</button>${projects.map((p)=>`<button class="idea-project-tab ${state.ideaProject===p.name?"active":""}" data-idea-project="${p.name}">${p.name}</button>`).join("")}`;
  requestAnimationFrame(updateIdeaProjectArrows);
  const list = visibleIdeas();
  const featured = list.filter((idea) => idea.featured);
  $("#featuredIdeas").innerHTML = featured.length ? featured.map((idea,index)=>{
    const p=projects.find(x=>x.name===idea.project);
    return `<article class="featured-idea-card tone-${index + 1}" data-idea-id="${idea.id}">
      <header><strong>${String(index + 1).padStart(2, "0")}</strong><span>${formatCN(idea.created,true)}</span></header>
      <h4>${escapeHtml(idea.title)}</h4>
      <span class="tag"><span class="project-dot" style="background:${p.color}"></span>${idea.project}</span>
      <p>${escapeHtml(idea.content)}</p>
      <footer><span>继续展开</span><i class="ph ph-arrow-up-right"></i></footer>
    </article>`;
  }).join("") : `<div class="featured-empty"><span>本期还没有精选内容</span><button id="featuredAddIdea">记录第一条灵感</button></div>`;
  $("#ideasGrid").classList.toggle("is-empty", list.length === 0);
  $("#ideasGrid").innerHTML = list.length ? list.map((idea)=>{
    const p=projects.find(x=>x.name===idea.project);
    return `<article class="recent-idea-row" data-idea-id="${idea.id}">
      <span class="project-dot" style="background:${p.color}"></span>
      <strong>${escapeHtml(idea.title)}</strong>
      <span class="tag">${idea.project}</span>
      <p>${escapeHtml(idea.content)}</p>
      <time>${formatCN(idea.created,true)}</time>
      <i class="ph ph-arrow-right"></i>
    </article>`;
  }).join("") : `<div class="empty-state idea-empty-state"><div><i class="ph ph-lightbulb"></i><strong>这里还没有灵感</strong><span>记录第一个念头吧</span></div></div>`;
}

function renderMetrics() {
  const todayTasks = tasks.filter((t) => isToday(t.date));
  const done = todayTasks.filter((t) => t.done).length;
  const due = todayTasks.filter((t) => !t.done).length;
  const progress = todayTasks.length ? Math.round(done / todayTasks.length * 100) : 0;
  $("#previewToday").textContent = todayTasks.length;
  $("#previewDone").textContent = done;
  $("#previewDue").textContent = due;
  $("#previewProgress").textContent = `${progress}%`;
  $("#previewProgressRing").style.setProperty("--progress", `${progress * 3.6}deg`);
  $$("[data-today-status]").forEach((button) => button.classList.toggle("active", button.dataset.todayStatus === state.status));
}

function renderQuadrants() {
  const filtered = visibleTasks();
  $("#quadrantGrid").innerHTML = Object.entries(quadrantMeta).map(([key, meta]) => {
    const list = filtered.filter((t) => t.quadrant === key);
    return `<article class="quadrant" data-quadrant="${key}">
      <div class="quadrant-head"><span class="quadrant-indicator" style="background:${meta.color}"></span><strong>${meta.title}</strong><span>${meta.caption} · ${list.length}</span><button class="icon-button quick-add" data-add-quadrant="${key}" aria-label="在${meta.title}添加事项"><i class="ph ph-plus"></i></button></div>
      <div class="task-list">${list.length ? list.map(taskCard).join("") : `<div class="empty-state"><strong>暂无事项</strong></div>`}</div>
    </article>`;
  }).join("");
  bindDragAndCards();
}

function taskCard(task) {
  const project = projects.find((p) => p.name === task.project);
  return `<article class="task-card ${task.quadrant} ${task.done ? "done" : ""}" style="--project-color:${project.color}" draggable="true" data-task-id="${task.id}">
    <div class="task-top"><span class="tag"><span class="project-dot" style="background:${project.color}"></span>${task.project}</span><button class="icon-button task-menu" data-delete-card="${task.id}" aria-label="删除事项"><i class="ph ph-trash"></i></button></div>
    <h3>${escapeHtml(task.title)}</h3>
    ${task.description ? `<p>${escapeHtml(task.description)}</p>` : ""}
    <div class="task-footer"><span class="date-chip"><i class="ph ph-calendar-blank"></i>${isToday(task.date) ? "今天" : formatCN(task.date,true)}</span><button class="complete-chip" data-complete="${task.id}"><i class="ph ${task.done ? "ph-arrow-counter-clockwise" : "ph-check"}"></i>${task.done ? "恢复" : "完成"}</button></div>
  </article>`;
}

function renderCalendar() {
  const base = new Date(today.getFullYear(), today.getMonth(), 1);
  $("#calendarMonth").textContent = `${base.getFullYear()}年 ${base.getMonth() + 1}月`;
  const mondayIndex = (base.getDay() + 6) % 7;
  const start = new Date(base);
  start.setDate(1 - mondayIndex);
  $("#calendarGrid").innerHTML = Array.from({ length: 42 }, (_, i) => {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    const iso = toISO(date);
    const outside = date.getMonth() !== base.getMonth();
    const hasTasks = tasks.some((t) => t.date === iso);
    return `<button class="calendar-day ${outside ? "outside" : ""} ${hasTasks ? "has-tasks" : ""} ${state.selectedDate === iso ? "selected" : ""}" data-date="${iso}">${date.getDate()}</button>`;
  }).join("");
}

function renderFilterCount() {
  const activeFilters = [state.project, state.status, state.quadrant].filter((value) => value !== "all").length + (state.search ? 1 : 0);
  $("#activeFilterCount").textContent = activeFilters;
  $("#activeFilterCount").classList.toggle("visible", activeFilters > 0);
  $("#filterToggle").classList.toggle("active", state.filtersOpen);
  const completed = tasks.filter((task) => task.done && (state.nav === "all" || task.date === state.selectedDate)).length;
  $("#completedCount").textContent = completed;
  $("#completedToggle").classList.toggle("active", state.showCompleted || state.status === "done");
  $("#completedToggle i").className = `ph ${state.showCompleted || state.status === "done" ? "ph-eye" : "ph-eye-slash"}`;
  $("#completedToggle span").textContent = state.showCompleted || state.status === "done" ? "隐藏已完成" : "显示已完成";
}

function bindEvents() {
  $("#addTaskButton").addEventListener("click", () => openDrawer());
  $("#scheduleAdd").addEventListener("click", () => openDrawer());
  $("#scheduleToday").addEventListener("click", () => { state.selectedDate = toISO(today); render(); });
  $("#schedulePrev").addEventListener("click", () => shiftSchedule(-1));
  $("#scheduleNext").addEventListener("click", () => shiftSchedule(1));
  $("#settingsButton").addEventListener("click", () => showToast("设置功能将在下一版开放"));
  $("#taskDate").addEventListener("change", toggleTaskScheduleOptions);
  $("#addProjectButton").addEventListener("click", () => openProjectModal());
  $("#addIdeaButton").addEventListener("click", () => openIdeaModal());
  $("#ideaProjectPrev").addEventListener("click", () => scrollIdeaProjects(-1));
  $("#ideaProjectNext").addEventListener("click", () => scrollIdeaProjects(1));
  $("#ideaProjectTabs").addEventListener("scroll", updateIdeaProjectArrows, { passive: true });
  window.addEventListener("resize", updateIdeaProjectArrows);
  $("#closeDrawer").addEventListener("click", closeDrawer);
  $("#closeProjectModal").addEventListener("click", closeProjectModal);
  $("#closeIdeaModal").addEventListener("click", closeIdeaModal);
  $("#overlay").addEventListener("click", () => { closeDrawer(); closeProjectModal(); closeIdeaModal(); $("#sidebar").classList.remove("open"); });
  $("#searchInput").addEventListener("input", (e) => { state.search = e.target.value; render(); });
  $("#projectFilter").addEventListener("change", (e) => { state.project = e.target.value; render(); });
  $("#statusFilter").addEventListener("change", (e) => { state.status = e.target.value; state.showCompleted = state.status !== "open"; render(); });
  $("#quadrantFilter").addEventListener("change", (e) => { state.quadrant = e.target.value; render(); });
  $("#filterToggle").addEventListener("click", () => { state.filtersOpen = !state.filtersOpen; render(); });
  $("#completedToggle").addEventListener("click", () => { state.showCompleted = !state.showCompleted; render(); });
  $("#clearFilters").addEventListener("click", clearFilters);
  $("#todayReset").addEventListener("click", () => selectDate(toISO(today)));
  $("#taskForm").addEventListener("submit", saveTask);
  $("#projectForm").addEventListener("submit", saveProject);
  $("#ideaForm").addEventListener("submit", saveIdea);
  $("#deleteIdea").addEventListener("click", deleteIdea);
  $("#deleteProject").addEventListener("click", deleteProject);
  $("#deleteTask").addEventListener("click", deleteTask);
  $("#completeTask").addEventListener("click", toggleDrawerTask);
  $("#mobileMenu").addEventListener("click", () => { $("#sidebar").classList.add("open"); $("#overlay").classList.add("open"); });
  $("#sidebarToggle").addEventListener("click", toggleSidebar);
  document.addEventListener("click", handleDelegatedClick);
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); $("#searchInput").focus(); }
    if (e.key === "Escape") { closeDrawer(); closeProjectModal(); closeIdeaModal(); }
  });
  $$("[data-toast]").forEach((button) => button.addEventListener("click", () => showToast(button.dataset.toast)));
}

function toggleSidebar() {
  if (window.innerWidth <= 760) {
    $("#sidebar").classList.remove("open");
    $("#overlay").classList.remove("open");
    return;
  }
  const collapsed = $(".app-shell").classList.toggle("sidebar-collapsed");
  $("#sidebarToggle").setAttribute("aria-label", collapsed ? "展开侧栏" : "折叠侧栏");
}

function scrollIdeaProjects(direction) {
  const tabs = $("#ideaProjectTabs");
  tabs.scrollBy({ left: direction * Math.max(180, tabs.clientWidth * .65), behavior: "smooth" });
  window.setTimeout(updateIdeaProjectArrows, 250);
}

function updateIdeaProjectArrows() {
  const tabs = $("#ideaProjectTabs");
  if (!tabs) return;
  const overflow = tabs.scrollWidth > tabs.clientWidth + 2;
  $("#ideaProjectPrev").classList.toggle("visible", overflow && tabs.scrollLeft > 2);
  $("#ideaProjectNext").classList.toggle("visible", overflow && tabs.scrollLeft + tabs.clientWidth < tabs.scrollWidth - 2);
}

function handleDelegatedClick(e) {
  const cardDelete = e.target.closest("[data-delete-card]");
  if (cardDelete) {
    e.stopPropagation();
    const id = Number(cardDelete.dataset.deleteCard);
    tasks = tasks.filter((task) => task.id !== id);
    showToast("事项已删除");
    render();
    return;
  }
  const project = e.target.closest("[data-project]");
  const projectEdit = e.target.closest("[data-edit-project]");
  if (projectEdit) { e.stopPropagation(); openProjectModal(projectEdit.dataset.editProject); return; }
  if (project) {
    if (state.nav === "ideas") {
      state.ideaProject = project.dataset.project;
      state.project = "all";
    } else {
      state.project = project.dataset.project;
      $("#projectFilter").value = state.project;
    }
    render();
    return;
  }
  const day = e.target.closest("[data-date]");
  if (day) { selectDate(day.dataset.date); return; }
  const timelineDate = e.target.closest("[data-timeline-date]");
  if (timelineDate) { state.selectedDate = timelineDate.dataset.timelineDate; render(); return; }
  const timelineGroup = e.target.closest("[data-timeline-group-date]");
  if (timelineGroup && !e.target.closest("[data-timeline-task]")) { state.selectedDate = timelineGroup.dataset.timelineGroupDate; render(); return; }
  const nav = e.target.closest("[data-nav]");
  if (nav) {
    state.nav = nav.dataset.nav;
    state.search = "";
    $("#searchInput").value = "";
    $$(".nav-item").forEach((item) => item.classList.toggle("active", item === nav));
    $("#sidebar").classList.remove("open");
    if (!$("#taskDrawer").classList.contains("open") && !$("#projectModal").classList.contains("open") && !$("#ideaModal").classList.contains("open")) {
      $("#overlay").classList.remove("open");
    }
    render();
  }
  const quick = e.target.closest("[data-add-quadrant]");
  if (quick) openDrawer(null, quick.dataset.addQuadrant);
  const todayStatus = e.target.closest("[data-today-status]");
  if (todayStatus) {
    state.status = todayStatus.dataset.todayStatus;
    state.showCompleted = state.status !== "open";
    $("#statusFilter").value = state.status;
    render();
  }
  const addTask = e.target.closest("[data-add-task]");
  if (addTask) openDrawer();
  const period = e.target.closest("[data-period]");
  if (period) { state.period = period.dataset.period; render(); }
  const plannerStatus = e.target.closest("[data-planner-status]");
  if (plannerStatus) { state.plannerStatus = plannerStatus.dataset.plannerStatus; render(); }
  const scheduleView = e.target.closest("[data-schedule-view]");
  if (scheduleView) { state.scheduleView = scheduleView.dataset.scheduleView; render(); }
  const ideaProject = e.target.closest("[data-idea-project]");
  if (ideaProject) { state.ideaProject = ideaProject.dataset.ideaProject; render(); }
  if (e.target.closest("#featuredAddIdea")) { openIdeaModal(); return; }
  const ideaCard = e.target.closest("[data-idea-id]");
  if (ideaCard) openIdeaModal(Number(ideaCard.dataset.ideaId));
  const timelineTask = e.target.closest("[data-timeline-task]");
  if (timelineTask) openDrawer(Number(timelineTask.dataset.timelineTask));
}

function bindDragAndCards() {
  $$(".task-card").forEach((card) => {
    card.addEventListener("dragstart", (event) => {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", card.dataset.taskId);
      card.classList.add("dragging");
    });
    card.addEventListener("dragend", () => {
      card.classList.remove("dragging");
      $$(".quadrant").forEach((quadrant) => quadrant.classList.remove("drag-over"));
    });
    bindPointerDrag(card);
    card.addEventListener("click", (e) => {
      if (card.dataset.justDragged === "true") { card.dataset.justDragged = "false"; return; }
      if (e.target.closest("[data-delete-card]")) return;
      const complete = e.target.closest("[data-complete]");
      if (complete) { e.stopPropagation(); toggleComplete(Number(complete.dataset.complete)); return; }
      openDrawer(Number(card.dataset.taskId));
    });
  });
  $$(".quadrant").forEach((quadrant) => {
    quadrant.addEventListener("dragover", (e) => { e.preventDefault(); e.dataTransfer.dropEffect = "move"; quadrant.classList.add("drag-over"); });
    quadrant.addEventListener("dragleave", () => quadrant.classList.remove("drag-over"));
    quadrant.addEventListener("drop", (e) => {
      e.preventDefault();
      const id = Number(e.dataTransfer.getData("text/plain") || $(".task-card.dragging")?.dataset.taskId);
      $$(".quadrant").forEach((item) => item.classList.remove("drag-over"));
      const task = tasks.find((t) => t.id === id);
      if (!task || task.quadrant === quadrant.dataset.quadrant) return;
      task.quadrant = quadrant.dataset.quadrant;
      showToast(`已移至“${quadrantMeta[task.quadrant].title}”`);
      render();
    });
  });
}

function bindPointerDrag(card) {
  let start = null;
  let ghost = null;
  let active = false;
  const cleanup = () => {
    ghost?.remove();
    ghost = null;
    card.classList.remove("dragging");
    $$(".quadrant").forEach((q) => q.classList.remove("drag-over"));
  };
  card.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    start = { x: e.clientX, y: e.clientY };
    active = false;
    card.setPointerCapture?.(e.pointerId);
  });
  card.addEventListener("pointermove", (e) => {
    if (!start) return;
    if (!active && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) {
      active = true;
      card.dataset.justDragged = "true";
      card.classList.add("dragging");
      ghost = card.cloneNode(true);
      ghost.classList.add("drag-ghost");
      ghost.removeAttribute("draggable");
      document.body.appendChild(ghost);
    }
    if (!active) return;
    e.preventDefault();
    ghost.style.left = `${e.clientX + 12}px`;
    ghost.style.top = `${e.clientY + 12}px`;
    const target = document.elementFromPoint(e.clientX, e.clientY)?.closest(".quadrant");
    $$(".quadrant").forEach((q) => q.classList.toggle("drag-over", q === target));
  });
  card.addEventListener("pointerup", (e) => {
    if (active) {
      const target = document.elementFromPoint(e.clientX, e.clientY)?.closest(".quadrant");
      if (target) {
        const task = tasks.find((t) => t.id === Number(card.dataset.taskId));
        task.quadrant = target.dataset.quadrant;
        showToast(`已移至“${quadrantMeta[task.quadrant].title}”`);
      }
    }
    start = null;
    cleanup();
    if (active) render();
    active = false;
  });
  card.addEventListener("pointercancel", () => { start = null; active = false; cleanup(); });
}

function selectDate(date) {
  state.selectedDate = date;
  if (!["schedule", "all"].includes(state.nav)) state.nav = "today";
  $$(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.nav === state.nav));
  render();
}

function shiftSchedule(direction) {
  const selected = new Date(`${state.selectedDate}T00:00:00`);
  if (state.scheduleView === "month") selected.setMonth(selected.getMonth() + direction);
  else selected.setDate(selected.getDate() + direction * (state.scheduleView === "week" ? 7 : 1));
  state.selectedDate = toISO(selected);
  render();
}

function toggleTaskScheduleOptions() {
  const hasDate = Boolean($("#taskDate").value);
  $("#taskScheduleOptions").classList.toggle("visible", hasDate);
  if (!hasDate) {
    $("#taskStartTime").value = "";
    $("#taskEndTime").value = "";
    $("#taskRepeat").value = "none";
  }
}

function clearFilters() {
  state.project = state.status = state.quadrant = "all";
  state.search = "";
  state.showCompleted = true;
  $("#projectFilter").value = $("#statusFilter").value = $("#quadrantFilter").value = "all";
  $("#searchInput").value = "";
  render();
}

function openDrawer(id = null, defaultQuadrant = null) {
  $("#taskForm").reset();
  $("#taskId").value = id || "";
  $("#taskDate").value = state.selectedDate || toISO(today);
  $("#drawerEyebrow").textContent = id ? "TASK DETAILS" : "NEW TASK";
  $("#drawerTitle").textContent = id ? "编辑事项" : state.nav === "schedule" ? "添加日程" : "添加待办";
  $("#deleteTask").style.display = id ? "inline-flex" : "none";
  $("#completeTask").style.display = id ? "inline-flex" : "none";
  if (id) {
    const task = tasks.find((t) => t.id === id);
    $("#taskTitle").value = task.title;
    $("#taskDescription").value = task.description;
    $("#taskProject").value = task.project;
    $("#taskDate").value = task.date;
    $("#taskStartTime").value = task.startTime || "";
    $("#taskEndTime").value = task.endTime || "";
    $("#taskRepeat").value = task.repeat || "none";
    document.querySelector(`input[name="taskPriority"][value="${task.quadrant}"]`).checked = true;
    $("#taskSubtasks").value = task.subtasks.map((s) => s.text).join("\n");
    $("#completeTask").innerHTML = `<i class="ph ${task.done ? "ph-arrow-counter-clockwise" : "ph-check"}"></i>${task.done ? "恢复事项" : "标记完成"}`;
  } else if (defaultQuadrant) {
    document.querySelector(`input[name="taskPriority"][value="${defaultQuadrant}"]`).checked = true;
  }
  toggleTaskScheduleOptions();
  $("#taskDrawer").classList.add("open");
  $("#taskDrawer").setAttribute("aria-hidden", "false");
  $("#overlay").classList.add("open");
  setTimeout(() => $("#taskTitle").focus(), 250);
}

const projectColors = ["#7259d6", "#e37b59", "#42a994", "#589bd6", "#d79a42", "#d96591", "#596273"];

function openProjectModal(name = null) {
  $("#projectForm").reset();
  $("#originalProjectName").value = name || "";
  $("#projectEyebrow").textContent = name ? "EDIT PROJECT" : "NEW PROJECT";
  $("#projectModalTitle").textContent = name ? "调整项目分类" : "添加项目分类";
  $("#deleteProject").style.display = name ? "inline-flex" : "none";
  const current = projects.find((p) => p.name === name);
  $("#projectNameInput").value = current?.name || "";
  $("#projectColorOptions").innerHTML = projectColors.map((color, index) => `<label class="color-option"><input type="radio" name="projectColor" value="${color}" ${(current?.color === color || (!current && index === 0)) ? "checked" : ""}><span style="background:${color}"></span></label>`).join("");
  $("#projectModal").classList.add("open");
  $("#projectModal").setAttribute("aria-hidden", "false");
  $("#overlay").classList.add("open");
  setTimeout(() => $("#projectNameInput").focus(), 200);
}

function closeProjectModal() {
  $("#projectModal").classList.remove("open");
  $("#projectModal").setAttribute("aria-hidden", "true");
  if (!$("#taskDrawer").classList.contains("open") && !$("#ideaModal").classList.contains("open") && !$("#sidebar").classList.contains("open")) $("#overlay").classList.remove("open");
}

function saveProject(e) {
  e.preventDefault();
  const original = $("#originalProjectName").value;
  const name = $("#projectNameInput").value.trim();
  const color = document.querySelector('input[name="projectColor"]:checked')?.value || projectColors[0];
  if (!original && projects.some((p) => p.name === name)) { showToast("这个分类名称已经存在"); return; }
  if (original) {
    projects = projects.map((p) => p.name === original ? { name, color } : p);
    tasks.forEach((task) => { if (task.project === original) task.project = name; });
    ideas.forEach((idea) => { if (idea.project === original) idea.project = name; });
    if (state.project === original) state.project = name;
    if (state.ideaProject === original) state.ideaProject = name;
  } else {
    projects.push({ name, color });
  }
  fillProjectOptions();
  closeProjectModal();
  showToast(original ? "项目分类已更新" : "项目分类已添加");
  render();
}

function deleteProject() {
  const name = $("#originalProjectName").value;
  const linked = tasks.filter((task) => task.project === name).length;
  const fallback = projects.find((p) => p.name !== name);
  if (!fallback) { showToast("至少需要保留一个项目分类"); return; }
  tasks.forEach((task) => { if (task.project === name) task.project = fallback.name; });
  ideas.forEach((idea) => { if (idea.project === name) idea.project = fallback.name; });
  projects = projects.filter((p) => p.name !== name);
  if (state.project === name) state.project = "all";
  fillProjectOptions();
  closeProjectModal();
  showToast(linked ? `分类已删除，${linked} 个事项已移至“${fallback.name}”` : "项目分类已删除");
  render();
}

function closeDrawer() {
  $("#taskDrawer").classList.remove("open");
  $("#taskDrawer").setAttribute("aria-hidden", "true");
  if (!$("#projectModal").classList.contains("open") && !$("#ideaModal").classList.contains("open") && !$("#sidebar").classList.contains("open")) $("#overlay").classList.remove("open");
}

function openIdeaModal(id = null) {
  $("#ideaForm").reset();
  $("#ideaId").value = id || "";
  $("#ideaEyebrow").textContent = id ? "EDIT IDEA" : "NEW IDEA";
  $("#ideaModalTitle").textContent = id ? "继续完善灵感" : "记录一个灵感";
  $("#deleteIdea").style.display = id ? "inline-flex" : "none";
  if (id) {
    const idea = ideas.find((item) => item.id === id);
    $("#ideaTitle").value = idea.title; $("#ideaContent").value = idea.content; $("#ideaProject").value = idea.project; $("#ideaFeatured").checked = Boolean(idea.featured);
  } else if (state.project !== "all") $("#ideaProject").value = state.project;
  $("#ideaModal").classList.add("open"); $("#ideaModal").setAttribute("aria-hidden","false"); $("#overlay").classList.add("open");
  setTimeout(()=>$("#ideaTitle").focus(),200);
}

function closeIdeaModal() {
  $("#ideaModal").classList.remove("open"); $("#ideaModal").setAttribute("aria-hidden","true");
  if (!$("#taskDrawer").classList.contains("open") && !$("#projectModal").classList.contains("open") && !$("#sidebar").classList.contains("open")) $("#overlay").classList.remove("open");
}

function saveIdea(e) {
  e.preventDefault(); const id=Number($("#ideaId").value); const old=ideas.find((idea)=>idea.id===id);
  const idea={id:id||Date.now(),title:$("#ideaTitle").value.trim(),content:$("#ideaContent").value.trim(),project:$("#ideaProject").value,created:old?.created||toISO(today),featured:$("#ideaFeatured").checked};
  ideas=id?ideas.map((item)=>item.id===id?idea:item):[idea,...ideas]; closeIdeaModal(); showToast(id?"灵感已更新":"灵感已收好"); render();
}

function deleteIdea() {
  const id=Number($("#ideaId").value); ideas=ideas.filter((idea)=>idea.id!==id); closeIdeaModal(); showToast("灵感已删除"); render();
}

function saveTask(e) {
  e.preventDefault();
  const id = Number($("#taskId").value);
  const old = tasks.find((t) => t.id === id);
  const subtaskLines = $("#taskSubtasks").value.split("\n").map((s) => s.trim()).filter(Boolean);
  const startTime = $("#taskStartTime").value;
  let endTime = $("#taskEndTime").value;
  if (startTime && !endTime) endTime = `${String(Math.min(Number(startTime.slice(0,2)) + 1, 23)).padStart(2,"0")}:${startTime.slice(3)}`;
  if (!startTime) endTime = "";
  const task = {
    id: id || Date.now(),
    title: $("#taskTitle").value.trim(),
    description: $("#taskDescription").value.trim(),
    project: $("#taskProject").value,
    date: $("#taskDate").value || toISO(today),
    startTime,
    endTime,
    repeat: $("#taskRepeat").value,
    quadrant: document.querySelector('input[name="taskPriority"]:checked').value,
    done: old?.done || false,
    subtasks: subtaskLines.map((text) => ({ text, done: old?.subtasks.find((s) => s.text === text)?.done || false })),
  };
  tasks = id ? tasks.map((t) => t.id === id ? task : t) : [...tasks, task];
  closeDrawer();
  showToast(id ? "事项已更新" : "新事项已添加");
  render();
}

function deleteTask() {
  const id = Number($("#taskId").value);
  tasks = tasks.filter((t) => t.id !== id);
  closeDrawer();
  showToast("事项已删除");
  render();
}

function toggleDrawerTask() {
  toggleComplete(Number($("#taskId").value));
  closeDrawer();
}

function toggleComplete(id) {
  const task = tasks.find((t) => t.id === id);
  task.done = !task.done;
  if (task.done) task.subtasks.forEach((s) => s.done = true);
  showToast(task.done ? "做得好，事项已完成" : "事项已恢复");
  render();
}

let toastTimer;
function showToast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 2200);
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

init();
