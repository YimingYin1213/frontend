---
title: Community Calendar
permalink: /student/calendar
layout: safe-passage
active_tab: calendar
safe_passage: true
safe_passage_calendar: true
hide_title: true
---
<section class="safe-passage-calendar section-wrap" aria-labelledby="calendar-page-title">
  <header class="safe-passage-calendar-heading">
    <p class="eyebrow">A place to come together</p>
    <h1 id="calendar-page-title">Community <em>calendar</em></h1>
    <p>Find programs, support, and ways to connect with Safe Passage Heals.</p>
  </header>

  <div class="community-calendar-discovery">
    <div class="community-calendar-tools" aria-label="Calendar filters">
      <label class="community-calendar-search">
        <input id="communityEventSearch" type="search" aria-label="Search community events" placeholder="Search events" autocomplete="off">
      </label>
      <div class="community-calendar-filters" role="group" aria-label="Filter events by type">
        <button class="community-filter is-active" type="button" data-category="all" aria-pressed="true">All events</button>
        <button class="community-filter" type="button" data-category="awareness" aria-pressed="false">Awareness</button>
        <button class="community-filter" type="button" data-category="community" aria-pressed="false">Community events</button>
        <button class="community-filter" type="button" data-category="fundraiser" aria-pressed="false">Fundraisers</button>
        <button class="community-filter" type="button" data-category="workshop" aria-pressed="false">Workshops</button>
        <button class="community-filter" type="button" data-category="saved" aria-pressed="false">Saved <span id="savedEventCount">0</span></button>
      </div>
      <button id="clearCommunityFilters" class="community-filter-clear" type="button">Clear filters</button>
    </div>
    <p id="communityCalendarStatus" class="community-calendar-status" role="status" aria-live="polite">Loading community events…</p>
  </div>

  <div class="community-calendar-layout">
    <div id="communityCalendar" aria-label="Community events calendar"></div>
    <aside class="community-upcoming" aria-labelledby="communityUpcomingTitle">
      <div class="community-upcoming-heading">
        <p class="eyebrow">Plan a visit</p>
        <h2 id="communityUpcomingTitle">Upcoming events</h2>
        <p id="communityUpcomingMonth" class="community-upcoming-month"></p>
      </div>
      <div id="communityUpcomingList" class="community-upcoming-list" aria-live="polite">
        <p class="community-upcoming-empty">Loading events…</p>
      </div>
    </aside>
  </div>

  <p class="community-calendar-note">Select an event to see its details. Saved events stay in this browser.</p>
</section>

<div id="communityEventModal" class="community-event-backdrop" role="presentation" hidden>
  <section class="community-event-dialog" role="dialog" aria-modal="true" aria-labelledby="communityEventTitle" aria-describedby="communityEventDescription">
    <button id="closeCommunityEvent" class="community-event-close" type="button" aria-label="Close event details">&times;</button>
    <p id="communityEventCategory" class="eyebrow">Community event</p>
    <h2 id="communityEventTitle"></h2>
    <p id="communityEventDate" class="community-event-date"></p>
    <p id="communityEventLocation" class="community-event-location" hidden></p>
    <img id="communityEventImage" class="community-event-image" alt="" hidden>
    <p id="communityEventDescription"></p>
    <a id="communityEventRegistration" class="community-event-registration" target="_blank" rel="noopener noreferrer" hidden>More event information <span aria-hidden="true">↗</span></a>
    <div class="community-event-actions">
      <button id="saveCommunityEvent" type="button" class="community-event-primary">Save event</button>
      <button id="downloadCommunityEvent" type="button" class="community-event-secondary">Add to calendar</button>
    </div>
  </section>
</div>

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/fullcalendar@5.11.0/main.min.css">
<script src="https://cdn.jsdelivr.net/npm/fullcalendar@5.11.0/main.min.js"></script>
<script type="module">
  import { javaURI, fetchOptions } from '{{ site.baseurl }}/assets/js/api/config.js';

  const calendarRoot = document.getElementById('communityCalendar');
  const statusEl = document.getElementById('communityCalendarStatus');
  const searchEl = document.getElementById('communityEventSearch');
  const modal = document.getElementById('communityEventModal');
  const upcomingList = document.getElementById('communityUpcomingList');
  const upcomingMonth = document.getElementById('communityUpcomingMonth');
  const savedKey = 'safePassageSavedCommunityEvents';
  let allEvents = [];
  let selectedCategory = 'all';
  let calendar;
  let activeEvent;
  let eventReturnFocus;
  let savedEventIds;
  let savedStorageUnavailable = false;
  let selectedMonth = '';

  function getSavedEvents() {
    if (savedStorageUnavailable && savedEventIds) return new Set(savedEventIds);
    try {
      const saved = JSON.parse(localStorage.getItem(savedKey) || '[]');
      if (!Array.isArray(saved)) throw new Error('Saved events are not stored as a list.');
      savedEventIds = new Set(saved.map(String));
    } catch (error) {
      console.error('Could not read saved community events:', error);
      savedEventIds = new Set();
      savedStorageUnavailable = true;
    }
    return new Set(savedEventIds);
  }

  function parseEventDate(value) {
    if (value instanceof Date) return value;
    const dateOnly = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (dateOnly) return new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]));
    return new Date(value);
  }

  function setSavedEvents(saved) {
    savedEventIds = new Set(saved);
    try {
      localStorage.setItem(savedKey, JSON.stringify([...savedEventIds]));
    } catch (error) {
      console.error('Could not save community events in this browser:', error);
      savedStorageUnavailable = true;
    }
    document.getElementById('savedEventCount').textContent = savedEventIds.size;
    if (savedStorageUnavailable) {
      statusEl.textContent = 'Saved events may only be available until this page is closed.';
    }
  }

  function categoryFor(event) {
    const explicit = String(event.category || event.type || '').toLowerCase();
    const text = [event.title, event.description, event.keywords, explicit].join(' ').toLowerCase();
    if (/workshop|class|training|education session/.test(text)) return 'workshop';
    if (/fundrais|donat|benefit|gala/.test(text)) return 'fundraiser';
    if (/awareness|domestic violence|\bdv\b|walk a mile|advocacy/.test(text)) return 'awareness';
    return 'community';
  }

  function isOCSEvent(event) {
    const schoolClasses = [event.class, event.period].map(value => String(value || '').toUpperCase());
    const ocsDetails = [
      event.title,
      event.description,
      event.category,
      event.type,
      event.organization,
      event.source,
      event.class,
      event.period
    ].join(' ');
    return schoolClasses.some(schoolClass => ['CSA', 'CSP', 'CSSE'].includes(schoolClass)) ||
      /\b(?:CSA|CSP|CSSE)\s*$/i.test(String(event.title || '')) ||
      /\b(?:OCS|Open Coding Society)\b/i.test(ocsDetails);
  }

  function visibleEvents() {
    const query = searchEl.value.trim().toLowerCase();
    const saved = getSavedEvents();
    return allEvents.filter(event => {
      const matchesCategory = selectedCategory === 'all' ||
        (selectedCategory === 'saved' ? saved.has(event.id) : event.extendedProps.category === selectedCategory);
      const searchable = [event.title, event.extendedProps.description, event.extendedProps.categoryLabel, event.extendedProps.keywords].join(' ').toLowerCase();
      const matchesQuery = !query || searchable.includes(query);
      return matchesCategory && matchesQuery;
    });
  }

  function renderUpcomingEvents() {
    upcomingList.replaceChildren();
    const visible = visibleEvents();
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const events = visible
      .filter(event => event.extendedProps.monthKey === selectedMonth && parseEventDate(event.start) >= today)
      .sort((a, b) => parseEventDate(a.start) - parseEventDate(b.start));

    if (!events.length) {
      const empty = document.createElement('p');
      empty.className = 'community-upcoming-empty';
      empty.textContent = visible.length ? 'No upcoming events match these filters in this month.' : 'No events match these filters yet.';
      upcomingList.append(empty);
      return;
    }

    for (const event of events) {
      const item = document.createElement('article');
      item.className = 'community-upcoming-item';
      const date = document.createElement('p');
      date.className = 'community-upcoming-date';
      date.textContent = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(parseEventDate(event.start));
      const title = document.createElement('h3');
      title.textContent = event.title;
      const description = document.createElement('p');
      description.className = 'community-upcoming-description';
      description.textContent = event.extendedProps.description || 'Event details are available in the event view.';
      const details = document.createElement('button');
      details.className = 'community-upcoming-details';
      details.type = 'button';
      details.textContent = 'View details →';
      details.addEventListener('click', () => {
        const calendarEvent = calendar.getEventById(event.id);
        if (calendarEvent) openEvent(calendarEvent, details);
      });
      item.append(date, title, description, details);
      upcomingList.append(item);
    }
  }

  function refreshEvents() {
    if (!calendar) return;
    calendar.removeAllEvents();
    calendar.addEventSource(visibleEvents());
    const shown = visibleEvents().length;
    statusEl.textContent = shown ? `${shown} ${shown === 1 ? 'event' : 'events'} shown` : 'No events match these filters yet.';
    if (savedStorageUnavailable) {
      statusEl.textContent += ' Saved events may only be available until this page is closed.';
    }
    renderUpcomingEvents();
  }

  function displayDate(date, hasTime) {
    return new Intl.DateTimeFormat('en-US', hasTime
      ? { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }
      : { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(date);
  }

  function openEvent(event, trigger = document.activeElement) {
    activeEvent = event;
    eventReturnFocus = trigger instanceof HTMLElement ? trigger : null;
    document.getElementById('communityEventCategory').textContent = event.extendedProps.categoryLabel;
    document.getElementById('communityEventTitle').textContent = event.title;
    const dateText = displayDate(event.start, event.extendedProps.hasTime);
    document.getElementById('communityEventDate').textContent = event.extendedProps.end
      ? `${dateText} – ${displayDate(parseEventDate(event.extendedProps.end), /T\d{2}:\d{2}/.test(String(event.extendedProps.end)))}`
      : dateText;
    document.getElementById('communityEventDescription').textContent = event.extendedProps.description || 'No additional event details are available.';
    const location = document.getElementById('communityEventLocation');
    location.textContent = event.extendedProps.location ? `Location: ${event.extendedProps.location}` : '';
    location.hidden = !event.extendedProps.location;
    const image = document.getElementById('communityEventImage');
    image.hidden = !event.extendedProps.image;
    image.alt = event.extendedProps.imageAlt || event.title;
    if (event.extendedProps.image) image.src = event.extendedProps.image;
    else image.removeAttribute('src');
    const registration = document.getElementById('communityEventRegistration');
    const registrationUrl = event.extendedProps.registrationUrl;
    registration.href = registrationUrl || '#';
    registration.hidden = !registrationUrl;
    const saved = getSavedEvents().has(event.id);
    const saveButton = document.getElementById('saveCommunityEvent');
    saveButton.textContent = saved ? 'Remove saved event' : 'Save event';
    modal.hidden = false;
    document.getElementById('closeCommunityEvent').focus();
  }

  function closeEvent() {
    modal.hidden = true;
    activeEvent = null;
    if (eventReturnFocus?.isConnected) eventReturnFocus.focus();
    else searchEl.focus();
    eventReturnFocus = null;
  }

  function downloadEvent(event) {
    const toICS = date => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const toICSDate = date => `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
    const escapeICS = value => String(value || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
    const start = event.extendedProps.hasTime
      ? `DTSTART:${toICS(event.start)}`
      : `DTSTART;VALUE=DATE:${toICSDate(event.start)}`;
    const body = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Safe Passage Heals//Community Calendar//EN',
      'BEGIN:VEVENT', `UID:${escapeICS(event.id)}@safepassageheals.org`, `DTSTAMP:${toICS(new Date())}`,
      start, `SUMMARY:${escapeICS(event.title)}`,
      `DESCRIPTION:${escapeICS(event.extendedProps.description)}`, 'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }));
    link.download = `${event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'community-event'}.ics`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  calendar = new FullCalendar.Calendar(calendarRoot, {
    initialView: 'dayGridMonth',
    height: 'auto',
    nowIndicator: true,
    dayMaxEvents: true,
    navLinks: true,
    selectable: false,
    headerToolbar: { left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek,listMonth' },
    views: { dayGridMonth: { buttonText: 'Month' }, timeGridWeek: { buttonText: 'Week' }, listMonth: { buttonText: 'Agenda' } },
    events: [],
    datesSet(info) {
      const monthStart = info.view.currentStart;
      selectedMonth = `${monthStart.getFullYear()}-${String(monthStart.getMonth() + 1).padStart(2, '0')}`;
      upcomingMonth.textContent = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(monthStart);
      renderUpcomingEvents();
    },
    eventClick(info) { openEvent(info.event, info.el); },
    eventDidMount(info) { info.el.title = info.event.extendedProps.description || info.event.title; }
  });
  calendar.render();
  setSavedEvents(getSavedEvents());

  document.querySelectorAll('.community-filter').forEach(button => {
    button.addEventListener('click', () => {
      selectedCategory = button.dataset.category;
      document.querySelectorAll('.community-filter').forEach(filter => {
        const active = filter === button;
        filter.classList.toggle('is-active', active);
        filter.setAttribute('aria-pressed', String(active));
      });
      refreshEvents();
    });
  });
  searchEl.addEventListener('input', refreshEvents);
  document.getElementById('clearCommunityFilters').addEventListener('click', () => {
    searchEl.value = '';
    selectedCategory = 'all';
    document.querySelectorAll('.community-filter').forEach(filter => {
      const active = filter.dataset.category === 'all';
      filter.classList.toggle('is-active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    refreshEvents();
    searchEl.focus();
  });
  document.getElementById('closeCommunityEvent').addEventListener('click', closeEvent);
  modal.addEventListener('click', event => { if (event.target === modal) closeEvent(); });
  document.addEventListener('keydown', event => {
    if (modal.hidden) return;
    if (event.key === 'Escape') {
      closeEvent();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = [...modal.querySelectorAll('button:not([disabled]), a[href]')]
      .filter(element => !element.hidden && element.getClientRects().length);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });
  document.getElementById('saveCommunityEvent').addEventListener('click', () => {
    if (!activeEvent) return;
    const saved = getSavedEvents();
    if (saved.has(activeEvent.id)) saved.delete(activeEvent.id); else saved.add(activeEvent.id);
    setSavedEvents(saved);
    document.getElementById('saveCommunityEvent').textContent = saved.has(activeEvent.id) ? 'Remove saved event' : 'Save event';
    refreshEvents();
  });
  document.getElementById('downloadCommunityEvent').addEventListener('click', () => {
    if (activeEvent) downloadEvent(activeEvent);
  });

  fetch(`${javaURI}/api/calendar/events`, fetchOptions)
    .then(response => {
      if (!response.ok) throw new Error(`Calendar service returned ${response.status}`);
      return response.json();
    })
    .then(events => {
      if (!Array.isArray(events)) throw new Error('Calendar service returned an unexpected response.');
      allEvents = events
        .filter(event => event && event.title && event.date && !isOCSEvent(event))
        .map(event => {
          const category = categoryFor(event);
          const rawDate = String(event.date);
          const parsedDate = parseEventDate(event.date);
          const registrationUrl = event.registrationUrl || event.registration_url || event.registration || '';
          const validRegistrationUrl = /^https?:\/\//i.test(String(registrationUrl)) ? String(registrationUrl) : '';
          return {
            id: String(event.id || `${event.title}-${event.date}`),
            title: event.title,
            start: event.date,
            color: '#8b6aa8',
            extendedProps: {
              description: event.description || '',
              category,
              categoryLabel: category === 'fundraiser' ? 'Fundraiser' : category === 'workshop' ? 'Workshop' : category === 'awareness' ? 'Awareness event' : 'Community event',
              keywords: event.keywords || event.tags || '',
              location: event.location || event.venue || event.meetingUrl || event.meeting_url || '',
              end: event.end || event.endDate || event.end_date || '',
              image: event.image || event.imageUrl || event.image_url || '',
              imageAlt: event.imageAlt || event.image_alt || '',
              registrationUrl: validRegistrationUrl,
              hasTime: /T\d{2}:\d{2}/.test(rawDate),
              monthKey: /^\d{4}-\d{2}/.test(rawDate) ? rawDate.slice(0, 7) : `${parsedDate.getFullYear()}-${String(parsedDate.getMonth() + 1).padStart(2, '0')}`
            }
          };
        });
      refreshEvents();
    })
    .catch(error => {
      console.error('Could not load community calendar:', error);
      statusEl.textContent = 'Community events are temporarily unavailable. Please check back soon.';
      upcomingList.replaceChildren();
      const unavailable = document.createElement('p');
      unavailable.className = 'community-upcoming-empty';
      unavailable.textContent = 'Events are temporarily unavailable. Please check back soon.';
      upcomingList.append(unavailable);
    });
</script>
