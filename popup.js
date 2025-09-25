document.getElementById("uploadBtn").addEventListener("click", async () => {
  const fileInput = document.getElementById("excelFile");
  if (!fileInput.files.length) {
    alert("Please select an Excel file.");
    return;
  }

  const file = fileInput.files[0];
  const reader = new FileReader();

  reader.onload = async (e) => {
    const data = new Uint8Array(e.target.result);
    const workbook = XLSX.read(data, { type: "array" });
    const sheetName = workbook.SheetNames[0];
    const sheet = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1 });

    // Store data in extension storage
    await chrome.storage.local.set({ excelData: sheet });
    alert("Excel uploaded. You can now run auto-assign.");
  };

  reader.readAsArrayBuffer(file);
});
