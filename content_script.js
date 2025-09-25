function pageLog(msg, type = "info") {
  console.log(`[AutoAssign] ${msg}`);
}

async function assignRoomFromPopup(roomNumber, accessValue, selectors) {
  const popupTable = document.querySelector(selectors.popupTable);
  if (!popupTable) {
    pageLog("Popup table not found.", "error");
    return;
  }

  const headers = Array.from(popupTable.querySelectorAll("thead th")).map(h => h.innerText.trim());
  const roomIdx = headers.findIndex(h => h.toLowerCase().includes("room #"));
  const adaIdx  = headers.findIndex(h => h.toLowerCase().includes("ada"));

  if (roomIdx === -1) {
    pageLog("Could not find Room # column in popup table.", "error");
    return;
  }

  const rows = popupTable.querySelectorAll("tbody tr");
  for (const row of rows) {
    const cells = row.querySelectorAll("td");
    if (!cells.length) continue;

    const popupRoom = cells[roomIdx]?.innerText.trim();
    const popupADA  = adaIdx >= 0 ? cells[adaIdx]?.innerText.trim().toLowerCase() : "";

    if (popupRoom === String(roomNumber)) {
      if (accessValue && accessValue !== "" && popupADA.indexOf(accessValue.toLowerCase()) === -1) {
        pageLog(`Room ${roomNumber} found but ADA mismatch.`, "warn");
        continue;
      }

      // Double-click the cell
      const cell = cells[roomIdx];
      const dblClick = new MouseEvent("dblclick", { bubbles: true, cancelable: true });
      cell.dispatchEvent(dblClick);

      pageLog(`Assigned Room ${roomNumber} (ADA=${popupADA || "N/A"}).`, "success");
      break;
    }
  }
}
