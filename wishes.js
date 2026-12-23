// ==========================================================
// Blessings & RSVP Book Logic (wishes.html)
// Ashwin Raj & Vishnupriya — 20 & 21 January 2027
// Shared localStorage key with index.html
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "ashwin_vishnupriya_wishes_2027";

  const statTotalWishes = document.getElementById("statTotalWishes");
  const statTotalGuests = document.getElementById("statTotalGuests");
  const statWeddingCount = document.getElementById("statWeddingCount");
  const statReceptionCount = document.getElementById("statReceptionCount");

  const searchInput = document.getElementById("wishSearchInput");
  const filterPills = document.querySelectorAll("#eventFilterPills .filter-pill");
  const viewCardsBtn = document.getElementById("viewCardsBtn");
  const viewListBtn = document.getElementById("viewListBtn");
  const exportCsvBtn = document.getElementById("exportCsvBtn");
  const exportJsonBtn = document.getElementById("exportJsonBtn");
  const importJsonInput = document.getElementById("importJsonInput");

  const resultsLabel = document.getElementById("wishesResultsLabel");
  const toastEl = document.getElementById("wishesToast");
  const emptyState = document.getElementById("wishesEmptyState");
  const emptyStateText = document.getElementById("emptyStateText");
  const cardsContainer = document.getElementById("wishesCardsContainer");
  const tableContainer = document.getElementById("wishesTableContainer");
  const tableBody = document.getElementById("wishesTableBody");

  let activeFilter = "all";
  let viewMode = "cards";
  let toastTimer = null;

  function loadEntries() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed.map((entry, idx) => ({
        id: entry.id || `legacy_${entry.timestamp || idx}_${idx}`,
        name: String(entry.name || "Well Wisher"),
        count: String(entry.count || "1 Guest"),
        guestNumber: Number(entry.guestNumber) || parseInt(entry.count, 10) || 1,
        event: String(entry.event || "Both Wedding & Reception"),
        blessing: String(entry.blessing || ""),
        timestamp: Number(entry.timestamp) || Date.now()
      }));
    } catch (e) {
      return [];
    }
  }

  function saveEntries(entries) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (e) {
      showToast("Unable to save changes in browser storage.");
    }
  }

  const WHATSAPP_NUMBER = "917736931582";

  function buildWhatsappUrl(entry) {
    const lines = [
      "✨ *Wedding & Reception RSVP / Wishes* ✨",
      "*Ashwin Raj & Vishnupriya*",
      "",
      `👤 *Name:* ${entry.name}`,
      `👥 *Guests:* ${entry.count}`,
      `📅 *Attending:* ${entry.event}`
    ];
    if (entry.blessing) {
      lines.push("", "💐 *Blessings & Wishes:*", entry.blessing);
    } else {
      lines.push("", "💐 Wishing Ashwin Raj & Vishnupriya a lifetime of love, joy, and happiness!");
    }
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 2800);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function classifyEvent(eventText) {
    const lower = eventText.toLowerCase();
    if (lower.includes("both")) return "both";
    if (lower.includes("wedding") && !lower.includes("reception")) return "wedding";
    if (lower.includes("reception") && !lower.includes("wedding only")) return "reception";
    if (lower.includes("unable") || lower.includes("sending")) return "blessings";
    return "both";
  }

  function isAttendingWedding(entry) {
    const type = classifyEvent(entry.event);
    return type === "both" || type === "wedding";
  }

  function isAttendingReception(entry) {
    const type = classifyEvent(entry.event);
    return type === "both" || type === "reception";
  }

  function isAttendingAny(entry) {
    return classifyEvent(entry.event) !== "blessings";
  }

  function formatDate(ts) {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit"
      }).format(new Date(ts));
    } catch (e) {
      return "";
    }
  }

  function getBadgeClass(eventText) {
    const type = classifyEvent(eventText);
    if (type === "both") return "badge-both";
    if (type === "wedding") return "badge-wedding";
    if (type === "reception") return "badge-reception";
    return "badge-blessings";
  }

  function updateStats(entries) {
    let totalGuests = 0;
    let weddingGuests = 0;
    let receptionGuests = 0;

    entries.forEach((e) => {
      const n = e.guestNumber;
      if (isAttendingAny(e)) totalGuests += n;
      if (isAttendingWedding(e)) weddingGuests += n;
      if (isAttendingReception(e)) receptionGuests += n;
    });

    if (statTotalWishes) statTotalWishes.textContent = String(entries.length);
    if (statTotalGuests) statTotalGuests.textContent = String(totalGuests);
    if (statWeddingCount) statWeddingCount.textContent = String(weddingGuests);
    if (statReceptionCount) statReceptionCount.textContent = String(receptionGuests);
  }

  function filterEntries(entries) {
    const query = (searchInput?.value || "").trim().toLowerCase();
    return entries.filter((entry) => {
      const type = classifyEvent(entry.event);
      let matchesFilter = true;
      if (activeFilter === "both") matchesFilter = type === "both";
      else if (activeFilter === "wedding") matchesFilter = isAttendingWedding(entry);
      else if (activeFilter === "reception") matchesFilter = isAttendingReception(entry);
      else if (activeFilter === "blessings") matchesFilter = type === "blessings";

      if (!matchesFilter) return false;
      if (!query) return true;

      return (
        entry.name.toLowerCase().includes(query) ||
        entry.blessing.toLowerCase().includes(query) ||
        entry.event.toLowerCase().includes(query)
      );
    });
  }

  function deleteEntry(id) {
    const entries = loadEntries();
    const target = entries.find((e) => e.id === id);
    const label = target ? target.name : "this entry";
    if (!window.confirm(`Remove the blessing/RSVP from ${label}?`)) return;

    const updated = entries.filter((e) => e.id !== id);
    saveEntries(updated);
    render();
    showToast("Entry removed.");
  }

  function render() {
    const allEntries = loadEntries();
    updateStats(allEntries);

    const filtered = filterEntries(allEntries);

    if (resultsLabel) {
      resultsLabel.textContent =
        filtered.length === allEntries.length
          ? `Showing ${filtered.length} ${filtered.length === 1 ? "entry" : "entries"}`
          : `Showing ${filtered.length} of ${allEntries.length} entries`;
    }

    if (filtered.length === 0) {
      if (cardsContainer) cardsContainer.style.display = "none";
      if (tableContainer) tableContainer.style.display = "none";
      if (emptyState) emptyState.style.display = "block";
      if (emptyStateText) {
        emptyStateText.textContent =
          allEntries.length === 0
            ? "Once guests submit their RSVP and blessings on the invitation page, every entry will appear beautifully right here."
            : "No blessings match your current search or event filter. Try clearing the search box or switching to All.";
      }
      return;
    }

    if (emptyState) emptyState.style.display = "none";

    // Render Cards View
    if (cardsContainer) {
      cardsContainer.innerHTML = "";
      filtered.forEach((entry) => {
        const card = document.createElement("article");
        card.className = "wish-book-card";
        const safeName = escapeHtml(entry.name);
        const safeCount = escapeHtml(entry.count);
        const safeEvent = escapeHtml(entry.event);
        const safeMsg = escapeHtml(
          entry.blessing || "Wishing Ashwin Raj & Vishnupriya a lifetime of love, joy, and togetherness!"
        );
        const dateStr = formatDate(entry.timestamp);
        const badgeCls = getBadgeClass(entry.event);

        const waUrl = buildWhatsappUrl(entry);

        card.innerHTML = `
          <div class="wish-card-top">
            <span class="event-status-badge ${badgeCls}">${safeEvent}</span>
            <div class="wish-card-actions no-print">
              <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="wish-wa-btn" title="Send this wish on WhatsApp (+91 7736931582)" aria-label="Send blessing from ${safeName} on WhatsApp">
                <i class="fa-brands fa-whatsapp"></i>
              </a>
              <button type="button" class="wish-delete-btn" data-id="${escapeHtml(entry.id)}" title="Delete entry" aria-label="Delete blessing from ${safeName}">
                <i class="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>
          <p class="wish-card-quote">“${safeMsg}”</p>
          <div class="wish-card-footer">
            <div>
              <strong class="wish-author">${safeName}</strong>
              <span class="wish-date"><i class="fa-regular fa-clock"></i> ${escapeHtml(dateStr)}</span>
            </div>
            <span class="wish-guest-pill"><i class="fa-solid fa-user-group"></i> ${safeCount}</span>
          </div>
        `;
        cardsContainer.appendChild(card);
      });
      cardsContainer.style.display = viewMode === "cards" ? "grid" : "none";
    }

    // Render Table View
    if (tableBody && tableContainer) {
      tableBody.innerHTML = "";
      filtered.forEach((entry, index) => {
        const tr = document.createElement("tr");
        const safeName = escapeHtml(entry.name);
        const safeCount = escapeHtml(entry.count);
        const safeEvent = escapeHtml(entry.event);
        const safeMsg = escapeHtml(entry.blessing || "—");
        const dateStr = formatDate(entry.timestamp);
        const badgeCls = getBadgeClass(entry.event);

        const waUrl = buildWhatsappUrl(entry);

        tr.innerHTML = `
          <td class="col-num">${index + 1}</td>
          <td class="col-name"><strong>${safeName}</strong></td>
          <td class="col-count">${safeCount}</td>
          <td><span class="event-status-badge ${badgeCls}">${safeEvent}</span></td>
          <td class="col-msg">${safeMsg}</td>
          <td class="col-date">${escapeHtml(dateStr)}</td>
          <td class="no-print col-action">
            <div class="wish-row-actions">
              <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="wish-wa-btn" title="Send on WhatsApp (+91 7736931582)" aria-label="Send blessing from ${safeName} on WhatsApp">
                <i class="fa-brands fa-whatsapp"></i>
              </a>
              <button type="button" class="wish-delete-btn" data-id="${escapeHtml(entry.id)}" title="Delete entry" aria-label="Delete blessing from ${safeName}">
                <i class="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </td>
        `;
        tableBody.appendChild(tr);
      });
      tableContainer.style.display = viewMode === "list" ? "block" : "none";
    }

    // Bind delete buttons
    document.querySelectorAll(".wish-delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        if (id) deleteEntry(id);
      });
    });
  }

  // Export helpers
  function downloadBlob(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function csvCell(value) {
    const s = String(value ?? "").replace(/"/g, '""');
    return `"${s}"`;
  }

  if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", () => {
      const entries = loadEntries();
      if (!entries.length) {
        showToast("No wishes to export yet.");
        return;
      }
      const header = ["Name", "Guests", "Guest Count (Numeric)", "Event", "Blessing / Wish", "Submitted At"];
      const rows = entries.map((e) => [
        csvCell(e.name),
        csvCell(e.count),
        csvCell(e.guestNumber),
        csvCell(e.event),
        csvCell(e.blessing),
        csvCell(formatDate(e.timestamp))
      ].join(","));
      downloadBlob([header.join(","), ...rows].join("\r\n"), "ashwin-vishnupriya-wishes.csv", "text/csv;charset=utf-8;");
      showToast("CSV exported!");
    });
  }

  if (exportJsonBtn) {
    exportJsonBtn.addEventListener("click", () => {
      const entries = loadEntries();
      if (!entries.length) {
        showToast("No wishes to back up yet.");
        return;
      }
      downloadBlob(JSON.stringify(entries, null, 2), "ashwin-vishnupriya-wishes-backup.json", "application/json");
      showToast("JSON backup saved!");
    });
  }

  if (importJsonInput) {
    importJsonInput.addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          if (!Array.isArray(imported)) throw new Error("Invalid format");
          const existing = loadEntries();
          const seenIds = new Set(existing.map((e) => e.id));
          let added = 0;

          imported.forEach((raw) => {
            if (!raw || !raw.name) return;
            const id = raw.id || `imp_${raw.timestamp || Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
            if (seenIds.has(id)) return;
            seenIds.add(id);
            existing.push({
              id,
              name: String(raw.name).trim(),
              count: String(raw.count || "1 Guest"),
              guestNumber: Number(raw.guestNumber) || parseInt(raw.count, 10) || 1,
              event: String(raw.event || "Both Wedding & Reception"),
              blessing: String(raw.blessing || "").trim(),
              timestamp: Number(raw.timestamp) || Date.now()
            });
            added++;
          });

          existing.sort((a, b) => b.timestamp - a.timestamp);
          saveEntries(existing);
          render();
          showToast(`Imported ${added} new ${added === 1 ? "blessing" : "blessings"}!`);
        } catch (err) {
          showToast("Invalid backup file. Please choose a valid JSON export.");
        } finally {
          importJsonInput.value = "";
        }
      };
      reader.readAsText(file);
    });
  }

  // Event listeners
  if (searchInput) {
    searchInput.addEventListener("input", render);
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.getAttribute("data-filter") || "all";
      render();
    });
  });

  if (viewCardsBtn && viewListBtn) {
    viewCardsBtn.addEventListener("click", () => {
      viewMode = "cards";
      viewCardsBtn.classList.add("active");
      viewListBtn.classList.remove("active");
      render();
    });
    viewListBtn.addEventListener("click", () => {
      viewMode = "list";
      viewListBtn.classList.add("active");
      viewCardsBtn.classList.remove("active");
      render();
    });
  }

  // Live sync across tabs (e.g., submitting on index.html while wishes.html is open)
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      render();
      showToast("New blessing synced!");
    }
  });

  render();
});
