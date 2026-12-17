import { useRef } from "react";
import { IgrSpreadsheet } from "@infragistics/igniteui-react-spreadsheet";
import { Workbook } from "@infragistics/igniteui-react-excel";

// 選択した Excel ファイルから Workbook を読み込む
const loadWorkbook = (file: File) =>
  new Promise<Workbook>((resolve, reject) => {
    Workbook.load(file, resolve, reject);
  });

export const App = () => {
  const spreadsheetRef = useRef<IgrSpreadsheet>(null);

  const openFile = async (files: FileList | null) => {
    if (files == null || files.length === 0 || spreadsheetRef.current == null) {
      return;
    }
    try {
      spreadsheetRef.current.workbook = await loadWorkbook(files[0]);
    } catch (e) {
      console.error("Workbook Load Error", e);
    }
  };

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24 }}>
      <input
        type="file"
        onChange={(e) => openFile(e.target.files)}
        accept=".xls, .xlt, .xlsx, .xlsm, .xltm, .xltx"
      />
      <IgrSpreadsheet ref={spreadsheetRef} width="800px" height="500px" />
    </div>
  );
};
